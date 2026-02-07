$(document).ready(function () {

    $("#calcBtn").on("click", function () {
        const hoursRaw = $("#hours").val();
        const hours = parseFloat(hoursRaw);

        // Validation: must be a number and > 0
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").show();
            $("#total").val("");
            return;
        }

        $("#hoursError").hide();

        const rate = window.jjRate; // from Razor
        const total = hours * rate;

        const formatted = total.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        });

        $("#total").val(formatted);
    });

    $("#hours").on("input", function () {
        $("#hoursError").hide();
    });

});
