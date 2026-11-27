// Q8 – Custom dropdown; no native <select> element is used
const dropdownButton = document.getElementById("dropdownButton");
const dropdownOptions = document.getElementById("dropdownOptions");
const selectedCourse = document.getElementById("selectedCourse");

dropdownButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = dropdownOptions.classList.contains("hidden");
    dropdownOptions.classList.toggle("hidden", !willOpen);
    dropdownButton.setAttribute("aria-expanded", String(willOpen));
});

dropdownOptions.addEventListener("click", (event) => {
    const optionButton = event.target.closest("button[data-value]");
    if (!optionButton) return;

    const selectedValue = optionButton.dataset.value;
    dropdownButton.textContent = `${selectedValue} ▾`;
    selectedCourse.textContent = `Selected course: ${selectedValue}`;
    dropdownOptions.classList.add("hidden");
    dropdownButton.setAttribute("aria-expanded", "false");
});

// Capturing phase: close the dropdown before the event reaches its target.
// The dropdown button stops propagation when it is clicked, so it stays open.
document.addEventListener("click", () => {
    dropdownOptions.classList.add("hidden");
    dropdownButton.setAttribute("aria-expanded", "false");
}, true);
