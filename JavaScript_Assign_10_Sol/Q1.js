// Q1 – jQuery AJAX live search for /products
$(function () {
    let searchTimer;

    $("#search").on("input", function () {
        const query = $(this).val().trim();
        clearTimeout(searchTimer);

        // Small debounce prevents sending a request for every rapid keystroke.
        searchTimer = setTimeout(function () {
            $("#loading").removeClass("hidden").show();
            $("#results").empty();

            $.ajax({
                url: "http://localhost:3001/products",
                method: "GET",
                data: { q: query },
                dataType: "json"
            })
            .done(function (products) {
                $("#results").empty();

                if (!products.length) {
                    $("#results").text("No products found");
                    return;
                }

                products.forEach(function (product) {
                    const $card = $("<article>").addClass("product-card");
                    $("<img>").attr({ src: product.image, alt: product.name, width: 120, height: 90 }).appendTo($card);
                    $("<h2>").text(product.name).appendTo($card);
                    $("<p>").text("Price: ₹" + product.price).appendTo($card);
                    $("#results").append($card);
                });
            })
            .fail(function () {
                $("#results").text("Could not load products. Check JSON Server.");
            })
            .always(function () {
                $("#loading").hide();
            });
        }, 250);
    });

    // Load all products when the page first opens.
    $("#search").trigger("input");
});
