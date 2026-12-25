
const cl = console.log;

const propertyForm = document.getElementById("propertyForm");
const propertyContainer = document.getElementById("propertyContainer");

const propertyNameControl = document.getElementById("propertyName");
const locationControl = document.getElementById("location");
const rentControl = document.getElementById("rent");
const roomsControl = document.getElementById("rooms");
const ownerDetailsControl = document.getElementById("ownerDetails");
const statusControl = document.getElementById("status");

let propertyArr = JSON.parse(localStorage.getItem("propertyArr")) || [];

function saveToLocalStorage() {
    localStorage.setItem("propertyArr", JSON.stringify(propertyArr));
}



// Create Property
function onPropertyCreate(e) {
    e.preventDefault();

    let propertyObj = {
        propertyId: Date.now(),
        propertyName: propertyNameControl.value.trim(),
        location: locationControl.value.trim(),
        rent: Number(rentControl.value),
        rooms: Number(roomsControl.value),
        ownerDetails: ownerDetailsControl.value.trim(),
        status: statusControl.value
    };

    propertyArr.push(propertyObj);

    saveToLocalStorage();


createcards(propertyArr);

    propertyForm.reset();


    cl(propertyArr);

Swal.fire({
        title: "Property Added Successfully!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false
    });
}

propertyForm.addEventListener("submit", onPropertyCreate);

function createcards(arr) {
    let result = "";

    arr.forEach(property => {
        result += `
            <div class="col-md-4 mb-4">
                <div class="card p-3">
                    <div class="card-body">

                        <h5 class="card-title">${property.propertyName}</h5>

                        <p><strong>Property ID:</strong> ${property.propertyId}</p>

                        <p><strong>Location:</strong> ${property.location}</p>

                        <p><strong>Rent:</strong> ₹${property.rent}</p>

                        <p><strong>Rooms:</strong> ${property.rooms}</p>

                        <p><strong>Owner Details:</strong> ${property.ownerDetails}</p>
                        
                        <p><strong>Status:</strong> ${property.status || "Available"}</p>

                        <button class="btn btn-info btn-sm"
                            onclick="onEdit(${property.propertyId})">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="onRemove(${property.propertyId})">
                            Delete
                        </button>

                    </div>
                </div>
            </div>
        `;
    });

    propertyContainer.innerHTML = result;
}

createcards(propertyArr);