export function validateForm(email: string, password: string): string | null {
    if (email === "" || password === "") {
        return "Заполните все поля";
    }

    if (!email.includes("@") || !email.includes(".")) {
        return "Введите правильную почту";
    }

    if (password.length < 6) {
        return "Пароль должен содержать минимум 6 символов";
    }

    if (!/\d/.test(password)) {
        return "Пароль должен содержать хотя бы одну цифру";
    }

    return null;
}
