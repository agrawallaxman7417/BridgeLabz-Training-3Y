// Q7 – Track mouse coordinates and place dots on double-click
const trackingBox = document.getElementById("trackingBox");
const coordinates = document.getElementById("coordinates");

trackingBox.addEventListener("mousemove", (event) => {
    coordinates.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
});

trackingBox.addEventListener("dblclick", (event) => {
    const boxRectangle = trackingBox.getBoundingClientRect();
    const redDot = document.createElement("span");
    redDot.className = "red-dot";

    // Convert viewport coordinates into coordinates relative to the box.
    redDot.style.left = `${event.clientX - boxRectangle.left}px`;
    redDot.style.top = `${event.clientY - boxRectangle.top}px`;
    trackingBox.appendChild(redDot);
});
