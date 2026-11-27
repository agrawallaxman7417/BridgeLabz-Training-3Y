// Q1 – Welcome greeting with time-based text and jQuery interactions
$(document).ready(function () {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) greeting = "Good Morning!";
    else if (hour < 17) greeting = "Good Afternoon!";
    else greeting = "Good Evening!";

    $("#greeting").text(greeting);

    // Change the greeting to a motivational quote.
    $("#changeGreeting").on("click", function () {
        $("#greeting").text("Believe in yourself — small steps create big results.");
    });

    // Toggle welcome message visibility.
    $("#toggleWelcome").on("click", function () {
        $("#welcomeMessage").toggle();
        $(this).text($("#welcomeMessage").is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
    });

    // Alert when the greeting itself is clicked.
    $("#greeting").on("click", function () {
        alert("Thanks for visiting! Have a wonderful day.");
    });
});
