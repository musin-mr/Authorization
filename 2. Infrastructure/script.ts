import { validateForm } from "./validation";

function findElement<T extends HTMLElement>(
    id: string,
    elementType: new () => T,
): T {
    const element = document.getElementById(id);

    if (!(element instanceof elementType)) {
        throw new Error(`Не найден элемент формы: ${id}`);
    }

    return element;
}

const form = findElement("login-form", HTMLFormElement);
const emailInput = findElement("email", HTMLInputElement);
const passwordInput = findElement("password", HTMLInputElement);
const rememberInput = findElement("remember", HTMLInputElement);
const message = findElement("form-message", HTMLParagraphElement);

interface LoginData {
    email: string;
    password: string;
    remember: boolean;
}

const correctEmail = "test@mail.ru";
const correctPassword = "123456";

function handleLogin(event: SubmitEvent): void {
    event.preventDefault();

    const loginData: LoginData = {
        email: emailInput.value.trim(),
        password: passwordInput.value,
        remember: rememberInput.checked,
    };

    message.style.color = "red";
    const error = validateForm(loginData.email, loginData.password);
    if (error) {
        message.textContent = error;
        return;
    }

    if (
        loginData.email === correctEmail &&
        loginData.password === correctPassword
    ) {
        message.style.color = "green";
        message.textContent = "Вы успешно вошли!";

        if (loginData.remember) {
            localStorage.setItem("savedEmail", loginData.email);
        } else {
            localStorage.removeItem("savedEmail");
        }

        sessionStorage.setItem("currentUser", loginData.email);
    } else {
        message.textContent = "Неверная почта или пароль";
    }
}

form.addEventListener("submit", handleLogin);

const clearMessage = () => {
    message.textContent = "";
};

emailInput.addEventListener("input", clearMessage);
passwordInput.addEventListener("input", clearMessage);
