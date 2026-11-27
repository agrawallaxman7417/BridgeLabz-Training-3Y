// Q3 – Task Manager using jQuery AJAX and query parameters
$(function () {
    function loadTasks() {
        const selectedFilter = $("#filter").val();
        const queryParameters = {};

        // JSON Server supports filtering by field values through query parameters.
        if (selectedFilter === "completed") {
            queryParameters.completed = true;
        } else if (selectedFilter) {
            queryParameters.priority = selectedFilter;
        }

        $.ajax({
            url: "http://localhost:3003/tasks",
            method: "GET",
            data: queryParameters,
            dataType: "json"
        })
        .done(function (tasks) {
            $("#tasks").empty();

            if (!tasks.length) {
                $("#tasks").append($("<li>").text("No tasks found."));
                return;
            }

            tasks.forEach(function (task) {
                const $item = $("<li>");
                const $checkbox = $("<input>", {
                    type: "checkbox",
                    checked: task.completed
                }).on("change", function () {
                    const newCompleted = this.checked;
                    $.ajax({
                        url: `http://localhost:3003/tasks/${task.id}`,
                        method: "PATCH",
                        contentType: "application/json",
                        data: JSON.stringify({ completed: newCompleted })
                    }).fail(function () {
                        // Revert checkbox if the PATCH request fails.
                        $checkbox.prop("checked", !newCompleted);
                        $("#error").text("Could not update task. Please try again.");
                    });
                });

                $item.append($checkbox, document.createTextNode(
                    ` ${task.title} (${task.priority}) ${task.completed ? "— Completed" : ""}`
                ));
                $("#tasks").append($item);
            });
        })
        .fail(function () {
            $("#error").text("Could not load tasks. Check JSON Server.");
        });
    }

    $("#filter").on("change", loadTasks);
    loadTasks();
});
