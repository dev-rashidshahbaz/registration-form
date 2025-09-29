function validateForm() {
    // Getnput values
    let fullName = document.getElementById('full-name').value.trim();
    let userName = document.getElementById('user-name').value.trim();
    let email = document.getElementById('email').value.trim();
    let genderMale = document.getElementById('male').checked;
    let genderFemale = document.getElementById('female').checked;
    let country = document.getElementById('country').value;
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirm-password').value;
    let terms = document.getElementById('terms').checked;

    let error_message = "";

    // Full Name
    if (fullName === "") {
        error_message = "Full Name cannot be empty.";
    }
    // User Name
    else if (userName === "") {
        error_message = "User Name cannot be empty.";
    }
    // Email
    else if (email === "") {
        error_message = "Email is required.";
    }
    else if (!email.includes('@') || !email.includes('.')) {
        error_message = "Email must contain '@' and '.' in correct order";
    }
    // Gender
    else if (!genderMale && !genderFemale) {
        error_message = "Please select a gender.";
    }
    // Country
    else if (country === "") {
        error_message = "Please select a country.";
    }
    // Password
    else if (password === "") {
        error_message = "Password is required.";
    }
    else if (password.length < 6) {
        error_message = "Password must be at least 6 characters long.";
    }
    // Confirm Password
    else if (confirmPassword === "") {
        error_message = "Confirm Password is required.";
    }
    else if (password !== confirmPassword) {
        error_message = "Confirm Password must exactly match Password.";
    }
    // Terms
    else if (!terms) {
        error_message = "You must accept Terms & Conditions before submission.";
    }

    // Show error if exists
    if (error_message !== "") {
        document.getElementById('errorMessage').innerHTML = error_message;
        document.getElementById('errorMessage').style.color = "red";
        return false; // stop form submission
    }

    // Success
    document.getElementById('errorMessage').innerHTML = "Form submitted successfully!";
    document.getElementById('errorMessage').style.color = "green";
    return true;
}
