// Q3 – Three-step form with validation and summary
const form = document.getElementById("multiStepForm");
const steps = Array.from(document.querySelectorAll(".step"));
const stepLabel = document.getElementById("stepLabel");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");
const summary = document.getElementById("summary");
const summaryContent = document.getElementById("summaryContent");
const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("password")
];
const errorElements = [
    document.getElementById("nameError"),
    document.getElementById("emailError"),
    document.getElementById("passwordError")
];
let currentStep = 0;

function validateCurrentStep() {
    const value = fields[currentStep].value.trim();
    let error = "";

    if (!value) {
        error = "This field is required.";
    } else if (currentStep === 1 && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)) {
        error = "Enter a valid email address.";
    } else if (currentStep === 2 && value.length < 6) {
        error = "Password must contain at least 6 characters.";
    }

    errorElements[currentStep].textContent = error;
    return error === "";
}

function showStep() {
    steps.forEach((step, index) => step.classList.toggle("hidden", index !== currentStep));
    stepLabel.textContent = `Step ${currentStep + 1} of 3`;
    backButton.disabled = currentStep === 0;
    nextButton.textContent = currentStep === 2 ? "Finish" : "Next";
}

nextButton.addEventListener("click", () => {
    if (!validateCurrentStep()) return;

    if (currentStep < 2) {
        currentStep++;
        showStep();
    } else {
        form.classList.add("hidden");
        stepLabel.classList.add("hidden");
        summary.classList.remove("hidden");
        summaryContent.textContent =
            `Name: ${fields[0].value.trim()} | Email: ${fields[1].value.trim()} | Password: ${"*".repeat(fields[2].value.length)}`;
    }
});

backButton.addEventListener("click", () => {
    if (currentStep > 0) {
        currentStep--;
        showStep();
    }
});

fields.forEach((field, index) => {
    field.addEventListener("input", () => {
        if (index === currentStep) validateCurrentStep();
    });
});

document.getElementById("restartButton").addEventListener("click", () => {
    form.reset();
    fields.forEach((field, index) => {
        field.value = "";
        errorElements[index].textContent = "";
    });
    currentStep = 0;
    summary.classList.add("hidden");
    form.classList.remove("hidden");
    stepLabel.classList.remove("hidden");
    showStep();
});

showStep();
