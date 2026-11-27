// Q10 – Registration form validation with live error clearing
$(function () {
    // Demonstration uniqueness check: these addresses are already registered.
    // Replace this array with a server-side uniqueness check in a real application.
    const registeredEmails = ["taken@example.com", "student@example.com"];

    function validateName() {
        const valid = $("#name").val().trim().length > 0;
        $("#nameError").text(valid ? "" : "Name is required.");
        $("#name").css("border", valid ? "" : "2px solid red");
        return valid;
    }

    function validateEmail() {
        const email = $("#email").val().trim();
        const validFormat = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
        let message = "";

        if (!email) message = "Email is required.";
        else if (!validFormat) message = "Enter a valid email address.";
        else if (registeredEmails.includes(email.toLowerCase())) message = "This email is already registered.";

        $("#emailError").text(message);
        $("#email").css("border", message ? "2px solid red" : "");
        return message === "";
    }

    function validatePassword() {
        const valid = $("#password").val().length >= 8;
        $("#passwordError").text(valid ? "" : "Password must be at least 8 characters.");
        $("#password").css("border", valid ? "" : "2px solid red");
        return valid;
    }

    // Revalidate on input so the error and red border disappear when corrected.
    $("#name").on("input", validateName);
    $("#email").on("input", validateEmail);
    $("#password").on("input", validatePassword);

    $("#registrationForm").on("submit", function (event) {
        event.preventDefault(); // Keep invalid data from being submitted/reloading the page.

        const nameValid = validateName();
        const emailValid = validateEmail();
        const passwordValid = validatePassword();

        if (nameValid && emailValid && passwordValid) {
            $("#formMessage").text("Registration successful!").removeClass("error").addClass("success");
        } else {
            $("#formMessage").text("Please correct the highlighted fields.").removeClass("success").addClass("error");
        }
    });
});
