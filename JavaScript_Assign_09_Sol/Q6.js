// Q6 – Subscription panel; dynamically attach and detach topic click handlers
$(function () {
    function showMessage(message) {
        $("#subscriptionStatus").empty()
            .append($("<span>").addClass("success").text(message));
    }

    // Attach a direct click handler to one topic button.
    function attachTopicHandler($topic) {
        $topic.on("click", function () {
            if ($(this).hasClass("subscribed")) {
                $(this).removeClass("subscribed").css("background", "");
                showMessage("Unsubscribed from " + $(this).text() + ". Notifications disabled.");
            } else {
                $(this).addClass("subscribed").css("background", "#16803c");
                showMessage("Subscribed to " + $(this).text() + ". Notifications enabled.");
            }

            // Mark the last-clicked topic so the user can remove that topic.
            $(".topic").removeClass("to-remove");
            $(this).addClass("to-remove");
        });
    }

    // Attach handlers to all five topics already present in the HTML.
    $(".topic").each(function () {
        attachTopicHandler($(this));
    });

    $("#addTopic").on("click", function () {
        const topicName = $("#newTopic").val().trim();
        if (!topicName) {
            showMessage("Please enter a topic name.");
            return;
        }

        // New topic receives its own click handler immediately.
        const $newTopic = $("<button>").addClass("topic").text(topicName);
        $("#topics").append($newTopic);
        attachTopicHandler($newTopic);
        $("#newTopic").val("");
        showMessage("Added new topic: " + topicName);
    });

    // Remove the selected topic and detach its click event with .off().
    $("<button>", { id: "removeTopic", text: "Remove Selected Topic" }).appendTo("main");
    $("#removeTopic").on("click", function () {
        const $selected = $(".topic.to-remove");
        if (!$selected.length) {
            showMessage("Select a topic to remove first.");
            return;
        }

        $selected.off("click").remove();
        showMessage("Selected subscription topic removed.");
    });
});
