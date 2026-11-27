// Q3 – Interactive FAQ with click, hover, double-click, focus and blur
$(function () {
    // Click question to toggle only its answer.
    $(".question").on("click", function () {
        $(this).next(".answer").slideToggle();
    });

    // Hover changes question color and restores it on mouse leave.
    $(".question").hover(
        function () { $(this).css("color", "#2457c5"); },
        function () { $(this).css("color", ""); }
    );

    // Double-click any question to collapse every answer.
    $(".question").on("dblclick", function () {
        $(".answer").slideUp();
    });

    // Focus/blur on feedback input highlights/resets its parent question.
    $(".answer input").on("focus", function () {
        $(this).closest(".faq-item").children(".question").css("background", "#fff2b3");
    }).on("blur", function () {
        $(this).closest(".faq-item").children(".question").css("background", "");
    });

    $(".answer").hide();
});
