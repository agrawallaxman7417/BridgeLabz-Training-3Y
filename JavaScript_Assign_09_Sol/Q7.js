// Q7 – Real-time course search, matching text highlighting and result count
$(function () {
    const $courses = $(".course");

    function filterCourses() {
        const query = $("#courseSearch").val().trim().toLowerCase();
        let matchCount = 0;

        $courses.each(function () {
            const $course = $(this);
            const originalText = $course.data("original-text") || $course.text();
            $course.data("original-text", originalText);

            if (!query) {
                $course.text(originalText).css("background", "").show();
                matchCount++;
                return;
            }

            const lowerText = originalText.toLowerCase();
            const matchIndex = lowerText.indexOf(query);

            if (matchIndex !== -1) {
                const before = originalText.slice(0, matchIndex);
                const matched = originalText.slice(matchIndex, matchIndex + query.length);
                const after = originalText.slice(matchIndex + query.length);
                // Use text nodes and <strong> rather than injecting raw user input as HTML.
                $course.empty().append(document.createTextNode(before))
                    .append($("<strong>").text(matched))
                    .append(document.createTextNode(after))
                    .css("background", "#fff2b3").show();
                matchCount++;
            } else {
                $course.hide();
            }
        });

        $("#courseCount").text(`${matchCount} course(s) found`);
    }

    // keyup performs live filtering as the user types.
    $("#courseSearch").on("keyup", filterCourses);
    $("#clearSearch").on("click", function () {
        $("#courseSearch").val("");
        filterCourses();
    });

    filterCourses();
});
