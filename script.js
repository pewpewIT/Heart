// Heart - small enhancements only.
// All validation is done by the browser (HTML attributes: required, pattern, type, min/max).

// 1) Demo forms: when the browser says the form is valid, show a friendly message.
//    (A "submit" event only fires after built-in HTML validation has passed.)
document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var status = form.querySelector(".form-status");
        if (status) {
            status.textContent = form.getAttribute("data-success");
        }
        form.reset();
    });
});

// 2) Donation eligibility questionnaire
var eligibilityForm = document.getElementById("eligibilityForm");

if (eligibilityForm) {
    eligibilityForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var result = document.getElementById("result");
        var answers = ["q1", "q2", "q3", "q4", "q5"].map(function (id) {
            return document.getElementById(id).value;
        });

        var allYes = answers.every(function (answer) {
            return answer === "yes";
        });

        if (allYes) {
            result.textContent =
                "Your answers meet the initial conditions. Please contact a blood bank for a final assessment.";
            result.classList.remove("not-eligible");
        } else {
            result.textContent =
                "You may not meet one of the initial conditions. Please contact a blood bank for advice.";
            result.classList.add("not-eligible");
        }
    });
}
