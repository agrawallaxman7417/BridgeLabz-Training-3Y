// Q9 – Two jQuery versions coexist using noConflict(true).
// Q9.html loads jQuery 1.12.4, saves it as jqV1, then loads 3.7.1 as jqV2.

jqV1(function () {
    const slides = [
        "Carousel slide 1 – Welcome",
        "Carousel slide 2 – Latest courses",
        "Carousel slide 3 – Student stories",
        "Carousel slide 4 – New events",
        "Carousel slide 5 – Career tips"
    ];
    let slideIndex = 0;

    // Version 1 rotates the carousel and highlights the active widget.
    setInterval(function () {
        slideIndex = (slideIndex + 1) % slides.length;
        jqV1("#carouselText").text(slides[slideIndex]);
    }, 2500);

    jqV1(".widget").on("click", function () {
        jqV1(".widget").removeClass("highlight");
        jqV1(this).addClass("highlight");
    });

    jqV1("#versionInfo").append("Carousel/widgets: jQuery " + jqV1.fn.jquery + " | ");
});

jqV2(function () {
    // Version 2 controls the notification modal.
    jqV2("#notifyButton").on("click", function () {
        jqV2("#notificationModal").fadeIn(200).removeClass("hidden");
    });

    jqV2("#closeModal").on("click", function () {
        jqV2("#notificationModal").fadeOut(200, function () {
            jqV2(this).addClass("hidden").show();
        });
    });

    // Version 2 attaches simple hover tooltips using each widget's title attribute.
    jqV2(".widget").on("mouseenter", function () {
        const tooltipText = jqV2(this).attr("title");
        jqV2(this).attr("data-original-title", tooltipText).attr("title", "Widget: " + tooltipText);
    }).on("mouseleave", function () {
        jqV2(this).attr("title", jqV2(this).attr("data-original-title"));
    });

    jqV2("#versionInfo").append("Modal/tooltips: jQuery " + jqV2.fn.jquery);
});
