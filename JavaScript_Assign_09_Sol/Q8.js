// Q8 – Dynamic blog post management with append, prepend, before and after
$(function () {
    let postNumber = 5;

    $("#addPost").on("click", function () {
        const title = $("#postTitle").val().trim() || `New Blog Post ${++postNumber}`;
        // append() inserts a new post at the end of the list.
        $("<article>").addClass("post").append($("<h2>").text(title),
            $("<p>").text("This is a newly added blog post.")).appendTo("#posts");
        $("#postTitle").val("");
    });

    $("#featuredPost").on("click", function () {
        // prepend() places the featured post at the beginning.
        $("<article>").addClass("post highlight").append(
            $("<h2>").text("Featured: The Future of Web Development"),
            $("<p>").text("A featured article for our readers.")
        ).prependTo("#posts");
    });

    $("#removePost").on("click", function () {
        $("#posts").children(".post").last().remove();
    });

    $("#addTags").on("click", function () {
        $(".post").each(function (index) {
            if ($(this).find(".tag").length) return;
            // before() and after() place tags around each post.
            $(this).before($("<span>").addClass("tag").text("POST " + (index + 1)));
            $(this).after($("<small>").addClass("tag-after").text(" — End of post"));
        });
    });

    $("#highlightKeywords").on("click", function () {
        // Highlight posts whose title or text contains a chosen keyword.
        $(".post").each(function () {
            const content = $(this).text().toLowerCase();
            $(this).toggleClass("highlight",
                content.includes("javascript") || content.includes("development"));
        });
    });
});
