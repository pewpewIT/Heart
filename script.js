
// HOSPITAL FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const hospitalCards = document.querySelectorAll(".hospital-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        hospitalCards.forEach(card => {
            const type = card.getAttribute("data-type");

            if (filter === "all" || filter === type) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


// DONATION ELIGIBILITY
const eligibilityForm = document.querySelector("#eligibilityForm");

if (eligibilityForm) {
    eligibilityForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const questions = [
            "q1", "q2", "q3", "q4", "q5"
        ];

        const answers = questions.map(id =>
            document.getElementById(id).value
        );

        const result = document.getElementById("result");

        if (answers.some(answer => answer === "")) {
            result.textContent = "Please answer all questions.";
            return;
        }

        if (answers.every(answer => answer === "yes")) {
            result.textContent =
                "Your answers meet the initial conditions. Please contact a blood bank for a final assessment.";
        } else {
            result.textContent =
                "You may not meet one of the initial conditions. Please contact a blood bank for advice.";
        }
    });
}
