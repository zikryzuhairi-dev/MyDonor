document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("eligibility-form");
    const resultContainer = document.getElementById("result-container");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const age = parseInt(document.getElementById("age").value);
        const weight = parseInt(document.getElementById("weight").value);
        const health = document.getElementById("health").value;
        const lifestyle = document.getElementById("lifestyle").value;

        let isEligible = true;
        const reasons = [];

        if (age < 18 || age > 60) {
            isEligible = false;
            reasons.push("Donors must be between 18 and 60 years of age.");
        }

        if (weight < 45) {
            isEligible = false;
            reasons.push("Donors must maintain a body weight of at least 45kg.");
        }

        if (health === "no") {
            isEligible = false;
            reasons.push("You must be clear of active illness symptoms.");
        }

        if (lifestyle === "yes") {
            isEligible = false;
            reasons.push("Recent tattoos or body piercing can defer eligibility for 6 months.");
        }

        if (isEligible) {
            resultContainer.innerHTML = `
                <div class="result-box eligible">
                    Congratulations. You are eligible to donate blood.
                </div>
            `;
            return;
        }

        const listItems = reasons.map(reason => `<li>${reason}</li>`).join("");
        resultContainer.innerHTML = `
            <div class="result-box not-eligible">
                Sorry, you are not yet eligible:
                <ul>${listItems}</ul>
            </div>
        `;
    });
});