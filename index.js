function validateForm() {
    let student = document.forms["checkout-form"]["buyer"].value;
    document.forms["checkout-form"]["buyer"].value = buyer.trim();
    if (buyer.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}