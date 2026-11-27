// Q6 – Real-time case-insensitive table filter
const searchInput = document.getElementById("searchInput");
const studentRows = document.querySelectorAll("#studentRows tr");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleRows = 0;

    studentRows.forEach((row) => {
        const rowText = row.textContent.toLowerCase();
        const matches = rowText.includes(searchTerm);
        row.hidden = !matches;
        if (matches) visibleRows++;
    });

    noResults.classList.toggle("hidden", visibleRows !== 0);
});
