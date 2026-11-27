// Q9 – Form validation with preventDefault() and live errors
const signupForm = document.getElementById("signupForm");
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const nameError = document.getElementById("signupNameError");
const emailError = document.getElementById("signupEmailError");
const passwordError = document.getElementById("signupPasswordError");
const submitMessage = document.getElementById("submitMessage");

function validateName() {
    nameError.textContent = signupName.value.trim() ? "" : "Name is required.";
    return nameError.textContent === "";
}

function validateEmail() {
    const email = signupEmail.value.trim();
    emailError.textContent = !email
        ? "Email is required."
        : !email.includes("@")
            ? "Email must contain @."
            : "";
    return emailError.textContent === "";
}

function validatePassword() {
    passwordError.textContent = signupPassword.value.length < 6
        ? "Password must contain at least 6 characters."
        : "";
    return passwordError.textContent === "";
}

// Revalidate a field as soon as the user edits it; hide success if changed.
signupName.addEventListener("input", () => {
    validateName();
    submitMessage.textContent = "";
});
signupEmail.addEventListener("input", () => {
    validateEmail();
    submitMessage.textContent = "";
});
signupPassword.addEventListener("input", () => {
    validatePassword();
    submitMessage.textContent = "";
});

signupForm.addEventListener("submit", (event) => {
    // Prevent the browser's default form submission and page reload.
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (isNameValid && isEmailValid && isPasswordValid) {
        submitMessage.textContent = "Form Submitted Successfully";
        signupForm.reset();
        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
    } else {
        submitMessage.textContent = "";
    }
});
