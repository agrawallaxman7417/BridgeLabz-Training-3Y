// Q2 – Product interactions, discount attribute selector is in CSS
$(function () {
    // Click a product card to highlight it; remove highlight from other cards.
    $(".product").on("click", function (event) {
        if ($(event.target).hasClass("favorite")) return;
        $(".product").removeClass("highlight");
        $(this).addClass("highlight");

        // data-stock attribute identifies unavailable products.
        if ($(this).attr("data-stock") === "out") {
            alert("Sorry, this product is currently out of stock.");
        }
    });

    // Hover shows the extra details paragraph.
    $(".product").hover(
        function () { $(this).find(".details").stop(true, true).slideDown(150); },
        function () { $(this).find(".details").stop(true, true).slideUp(150); }
    );

    // Favorite icon toggles selected state without triggering card click.
    $(".favorite").on("click", function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
    });
});
