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