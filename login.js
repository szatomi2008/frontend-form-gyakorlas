const form = document.getElementById("login-form");
const result = document.getElementById("result");
const email = document.getElementById("login-email");
const rememberMe = document.getElementById("remember-me");

const savedEmail = localStorage.getItem("rememberedEmail");

if (savedEmail) {
    email.value = savedEmail;
    rememberMe.checked = true;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (rememberMe.checked) {
        localStorage.setItem("rememberedEmail", email.value);
    } else {
        localStorage.removeItem("rememberedEmail");
    }

    result.textContent = `Signed in as ${email.value}`;
    result.hidden = false;
    form.elements.password.value = "";
});
