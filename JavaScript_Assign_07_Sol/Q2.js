// Q2 – Live character counter with warning colors
const textArea = document.getElementById("messageInput");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("resetButton");
const maximumCharacters = 100;

function updateCounter() {
    const remaining = maximumCharacters - textArea.value.length;
    counter.textContent = `${remaining} characters remaining`;
    counter.style.color = remaining === 0 ? "red" : remaining <= 20 ? "#c58b00" : "green";
}

// beforeinput prevents inserting more text once the limit is reached.
// maxlength is also set in HTML as an additional safeguard.
textArea.addEventListener("beforeinput", (event) => {
    const isInsertion = event.inputType.startsWith("insert");
    if (isInsertion && textArea.value.length >= maximumCharacters) {
        event.preventDefault();
    }
});

textArea.addEventListener("input", updateCounter);

resetButton.addEventListener("click", () => {
    textArea.value = "";
    updateCounter();
});

updateCounter();
