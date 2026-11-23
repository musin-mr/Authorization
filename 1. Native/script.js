
const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberInput = document.getElementById("remember");
const message = document.getElementById("form-message");

const correctEmail = "test@mail.ru";
const correctPassword = "123456";

function validateForm(email, password) {
    if (email === "" || password === "") {
        message.textContent = "Заполните все поля";
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Введите правильную почту";
        return false;
    }

    if (password.length < 6) {
        message.textContent = "Пароль должен содержать минимум 6 символов";
        return false;
    }

    if (!/\d/.test(password)) {
        message.textContent = "Пароль должен содержать хотя бы одну цифру";
        return false;
    }

    return true;
}

function handleLogin(event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    message.style.color = "red";
    if (!validateForm(email, password)) {
        return;
    }

    if (email === correctEmail && password === correctPassword) {
        message.style.color = "green";
        message.textContent = "Вы успешно вошли!";

        if (rememberInput.checked) {
            localStorage.setItem("savedEmail", email);
        } else {
            localStorage.removeItem("savedEmail");
        }

        sessionStorage.setItem("currentUser", email);
    } else {
        message.textContent = "Неверная почта или пароль";
    }
}

form.addEventListener("submit", handleLogin);

emailInput.addEventListener("input", () => {
    message.textContent = "";
});

passwordInput.addEventListener("input", () => {
    message.textContent = "";
});
