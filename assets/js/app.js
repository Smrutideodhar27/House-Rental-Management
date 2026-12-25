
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

function snackBar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2000,
        showConfirmButton: false
    });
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

    propertyForm.reset();

    snackBar("Property Added Successfully!", "success");

    cl(propertyArr);
}

propertyForm.addEventListener("submit", onPropertyCreate);
