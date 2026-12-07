// Get form element
const form = document.getElementById("contactForm");

// Form submission event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error message elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let subjectError = document.getElementById("subjectError");
    let messageError = document.getElementById("messageError");

    let successMessage = document.getElementById("successMessage");

    // Clear previous errors
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    subjectError.innerHTML = "";
    messageError.innerHTML = "";
    successMessage.innerHTML = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.innerHTML = "Name is required";
        isValid = false;
    }
    else if (name.length < 3) {
        nameError.innerHTML = "Name must contain at least 3 characters";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.innerHTML = "Email is required";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.innerHTML = "Enter a valid email address";
        isValid = false;
    }

    // Subject validation
    if (subject === "") {
        subjectError.innerHTML = "Subject is required";
        isValid = false;
    }
    else if (subject.length < 3) {
        subjectError.innerHTML = "Subject must contain at least 3 characters";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.innerHTML = "Message is required";
        isValid = false;
    }
    else if (message.length < 10) {
        messageError.innerHTML = "Message must contain at least 10 characters";
        isValid = false;
    }

    // Check validation result
    if (isValid) {

        successMessage.innerHTML = "Your message has been submitted successfully!";

        // Reset form
        form.reset();

    }

});