// Q5 – Team directory using manager/report relationships and traversal methods
$(function () {
    // Click manager: highlight direct reports within the same team container.
    $(".manager").on("click", function (event) {
        if ($(event.target).is("button")) return;
        $(this).siblings(".report").toggleClass("highlight");
    });

    // .next() traverses from the employee card to its following contact-info panel.
    // In this page, contact panels are the next sibling after each employee card.
    $(".employee").each(function () {
        const $contactPanel = $(this).next(".contact");
        $(this).hover(
            function () { $contactPanel.stop(true, true).slideDown(120); },
            function () { $contactPanel.stop(true, true).slideUp(120); }
        );
    });

    // Clicking a department title uses .parent() and .find() to locate its members.
    $(".department-title").on("click", function () {
        $(this).parent().find(".employee").toggleClass("highlight");
    });

    // Select a random employee and highlight its siblings.
    $(".selectEmployee").on("click", function () {
        const $team = $(this).closest(".team");
        const $employees = $team.children(".employee");
        const randomIndex = Math.floor(Math.random() * $employees.length);
        $employees.removeClass("selected");
        $employees.eq(randomIndex).addClass("selected");
        $employees.eq(randomIndex).siblings(".employee").addClass("highlight");
    });

    // Collapse/expand the team by traversing to parent and finding .team.
    $(".collapseTeam").on("click", function () {
        $(this).parent().find(".team").slideToggle();
    });

    $(".contact").hide();
});
