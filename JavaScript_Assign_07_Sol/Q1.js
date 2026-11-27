// Q1 – Product List Manager using event delegation
const productForm = document.getElementById("productForm");
const productInput = document.getElementById("productInput");
const productList = document.getElementById("productList");
const emptyMessage = document.getElementById("emptyMessage");

function updateEmptyMessage() {
    emptyMessage.hidden = productList.children.length > 0;
}

// Add a product as a list item with Edit and Delete buttons.
productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const productName = productInput.value.trim();
    if (!productName) return;

    const item = document.createElement("li");
    const nameSpan = document.createElement("span");
    nameSpan.className = "product-name";
    nameSpan.textContent = productName;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.className = "danger";
    deleteButton.textContent = "Delete";

    item.append(nameSpan, editButton, deleteButton);
    productList.appendChild(item);
    productInput.value = "";
    updateEmptyMessage();
});

// One parent listener handles Edit and Delete for all list items.
productList.addEventListener("click", (event) => {
    const actionButton = event.target.closest("button[data-action]");
    if (!actionButton || !productList.contains(actionButton)) return;

    const item = actionButton.closest("li");
    if (actionButton.dataset.action === "delete") {
        item.remove();
        updateEmptyMessage();
        return;
    }

    if (actionButton.dataset.action === "edit") {
        // Save any other item currently being edited before starting this one.
        saveActiveEdit();
        const nameSpan = item.querySelector(".product-name");
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = nameSpan.textContent;
        editInput.className = "edit-input";
        nameSpan.replaceWith(editInput);
        editInput.focus();
        activeEdit = { item, editInput, originalName: nameSpan.textContent };
    }
});

let activeEdit = null;

function saveActiveEdit() {
    if (!activeEdit) return;
    const { item, editInput, originalName } = activeEdit;
    const nameSpan = document.createElement("span");
    nameSpan.className = "product-name";
    nameSpan.textContent = editInput.value.trim() || originalName;
    editInput.replaceWith(nameSpan);
    activeEdit = null;
}

document.addEventListener("click", (event) => {
    // Clicking outside the edited list item auto-saves the edit.
    if (activeEdit && !activeEdit.item.contains(event.target)) {
        saveActiveEdit();
    }
});

productList.addEventListener("keydown", (event) => {
    if (event.target.classList.contains("edit-input") && event.key === "Enter") {
        event.preventDefault();
        saveActiveEdit();
    }
});
updateEmptyMessage();
