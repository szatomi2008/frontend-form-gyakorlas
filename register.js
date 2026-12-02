const form = document.getElementById("register-form");
const result = document.getElementById("result");
const password = document.getElementById("user-password");
const confirmPassword = document.getElementById("confirm-password");
const range = document.getElementById("exp-range");
const rangeValue = document.getElementById("range-value");

function showResult(title, lines) {
    const heading = document.createElement("h3");
    heading.textContent = title;

    const list = document.createElement("ul");
    list.style.marginLeft = "1.25rem";

    for (const line of lines) {
        const item = document.createElement("li");
        item.textContent = line;
        list.appendChild(item);
    }

    result.replaceChildren(heading, list);
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth" });
}

function checkPasswords() {
    const matches = password.value === confirmPassword.value;
    confirmPassword.setCustomValidity(matches ? "" : "Passwords do not match");
}

password.addEventListener("input", checkPasswords);
confirmPassword.addEventListener("input", checkPasswords);

range.addEventListener("input", () => {
    rangeValue.textContent = range.value;
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const country = document.getElementById("country-region");
    const interests = data.getAll("interests").join(", ");

    showResult("Registration successful", [
        `Name: ${data.get("first_name")} ${data.get("last_name")}`,
        `Email: ${data.get("email")}`,
        `Country: ${country.options[country.selectedIndex].text}`,
        `Subscription: ${data.get("subscription_plan")}`,
        `Proficiency: ${data.get("proficiency")}`,
        `Interests: ${interests || "none"}`,
    ]);
});

form.addEventListener("reset", () => {
    confirmPassword.setCustomValidity("");
    result.hidden = true;
    setTimeout(() => {
        rangeValue.textContent = range.value;
    });
});

document.getElementById("helper-button").addEventListener("click", () => {
    const missing = [...form.querySelectorAll("[required]")]
        .filter((field) => !field.validity.valid)
        .map((field) => field.labels[0].textContent.replace("*", "").trim());

    if (missing.length === 0) {
        showResult("Every required field is filled in correctly", []);
    } else {
        showResult("Still missing or invalid", missing);
    }
});
