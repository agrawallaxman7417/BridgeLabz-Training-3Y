// Q5 – Image gallery modal preview
const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const previewImage = document.getElementById("previewImage");
const closeModalButton = document.getElementById("closeModal");

gallery.addEventListener("click", (event) => {
    if (event.target.tagName !== "IMG") return;

    previewImage.src = event.target.src;
    previewImage.alt = event.target.alt;
    modal.classList.remove("hidden");
});

function closeModal() {
    modal.classList.add("hidden");
}

modal.addEventListener("click", closeModal);

// Prevent clicks inside the modal content from bubbling to the overlay.
modalContent.addEventListener("click", (event) => {
    event.stopPropagation();
});

closeModalButton.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
});
