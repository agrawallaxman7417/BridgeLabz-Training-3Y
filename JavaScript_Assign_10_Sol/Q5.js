// Q5 – Fetch and dynamically render timetable for selected weekday
const timetableEndpoint = "http://localhost:3005/timetable";
const daySelect = document.getElementById("day");
const scheduleContainer = document.getElementById("schedule");

async function loadTimetable(day) {
    scheduleContainer.textContent = "Loading timetable...";

    try {
        const response = await fetch(`${timetableEndpoint}?day=${encodeURIComponent(day)}`);
        if (!response.ok) throw new Error("Timetable request failed.");

        const classes = await response.json();
        scheduleContainer.innerHTML = "";

        if (classes.length === 0) {
            scheduleContainer.textContent = "No classes today.";
            return;
        }

        classes.forEach((classItem) => {
            const card = document.createElement("article");
            card.className = "row";

            const subject = document.createElement("h2");
            subject.textContent = classItem.subject;

            const faculty = document.createElement("p");
            faculty.textContent = "Faculty: " + classItem.faculty;

            const time = document.createElement("p");
            time.textContent = "Time: " + classItem.time;

            card.append(subject, faculty, time);
            scheduleContainer.appendChild(card);
        });
    } catch (error) {
        scheduleContainer.textContent = "Unable to load timetable. Check JSON Server.";
        console.error(error);
    }
}

daySelect.addEventListener("change", () => loadTimetable(daySelect.value));
loadTimetable(daySelect.value);
