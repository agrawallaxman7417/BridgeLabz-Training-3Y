// Q4 – Banner visibility, slide/fade effects and automatic rotation
$(function () {
    const $banners = $(".banner");
    let currentIndex = 0;

    // Hide only the banner whose own Hide button was clicked.
    $(".hideBanner").on("click", function () {
        $(this).closest(".banner").hide();
    });

    $("#showBanners").on("click", function () { $banners.show(); });
    $("#slideUp").on("click", function () { $banners.slideUp(); });
    $("#slideDown").on("click", function () { $banners.slideDown(); });
    $("#fadeOut").on("click", function () { $banners.fadeOut(400); });
    $("#fadeIn").on("click", function () { $banners.fadeIn(400); });

    // Rotate one banner every five seconds using fadeOut()/fadeIn().
    $banners.hide().eq(0).show();
    setInterval(function () {
        const $current = $banners.eq(currentIndex);
        currentIndex = (currentIndex + 1) % $banners.length;
        $current.fadeOut(500, function () {
            $banners.eq(currentIndex).fadeIn(500);
        });
    }, 5000);
});
