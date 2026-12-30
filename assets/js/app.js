
const cl = console.log;

const propertyForm = document.getElementById("propertyForm");
const propertyContainer = document.getElementById("propertyContainer");

const propertyNameControl = document.getElementById("propertyName");
const locationControl = document.getElementById("location");
const rentControl = document.getElementById("rent");
const roomsControl = document.getElementById("rooms");
const ownerDetailsControl = document.getElementById("ownerDetails");
const statusControl = document.getElementById("status");

const SubmitBtn = document.getElementById('SubmitBtn');
const UpdateBtn = document.getElementById('UpdateBtn');
const CancelBtn = document.getElementById('CancelBtn');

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


// ================== EDIT =======================================

function onEdit (id) {
    let EDIT_ID = id;
    propertyForm.setAttribute('edit-id', EDIT_ID)
    let EDIT_OBJ = propertyArr.find( f => f.propertyId == EDIT_ID);
    propertyNameControl.value = EDIT_OBJ.propertyName;
    locationControl.value = EDIT_OBJ.location;
    rentControl.value = EDIT_OBJ.rent;
    roomsControl.value = EDIT_OBJ.rooms;
    ownerDetailsControl.value = EDIT_OBJ.ownerDetails;
    statusControl.value = EDIT_OBJ.status || "Available";
    
    SubmitBtn.classList.add('d-none');
    UpdateBtn.classList.remove('d-none');
    CancelBtn.classList.remove('d-none');

}


// =============================== UPDATE ==============================


function onUpdate(){
  let UPDATED_ID = propertyForm.getAttribute('edit-id');
  let UPDATED_OBJ = {
        propertyId: UPDATED_ID,
        propertyName: propertyNameControl.value.trim(),
        location: locationControl.value.trim(),
        rent: Number(rentControl.value),
        rooms: Number(roomsControl.value),
        ownerDetails: ownerDetailsControl.value.trim(),
        status: statusControl.value
  }
  let getIndex = propertyArr.findIndex(f => f.propertyId == UPDATED_ID);
  propertyArr[getIndex] = UPDATED_OBJ;

  saveToLocalStorage();

  propertyForm.reset();
  createcards(propertyArr);

  SubmitBtn.classList.remove('d-none');
  UpdateBtn.classList.add('d-none');
  CancelBtn.classList.add('d-none');
}
//  Cancel Btn

function onCancel(){
    propertyForm.reset();
    SubmitBtn.classList.remove('d-none');
    UpdateBtn.classList.add('d-none');
    CancelBtn.classList.add('d-none');
}

UpdateBtn.addEventListener('click' , onUpdate);
CancelBtn.addEventListener('click', onCancel)

// ================= DELETE Functionality =================

function onRemove(id) {

    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this property?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Delete it!"
    }).then((result) => {

        if (result.isConfirmed) {
            let getIndex = propertyArr.findIndex(
                property => property.propertyId == id
            );

            propertyArr.splice(getIndex, 1);
            saveToLocalStorage();
            createcards(propertyArr);

            Swal.fire({
                title: "Deleted!",
                text: "Property has been deleted successfully.",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
}