import { useState, type FormEvent } from "react";
import { FormField } from "./FormField";
import { useLoginStore } from "./loginStore";

function FormMessage() {
    const message = useLoginStore((state) => state.message);
    const success = useLoginStore((state) => state.success);

    return (
        <p
            id="form-message"
            role="status"
            style={{ color: success ? "green" : "red" }}
        >
            {message}
        </p>
    );
}

export function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const login = useLoginStore((state) => state.login);
    const clearMessage = useLoginStore((state) => state.clearMessage);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        login(email, password, remember);
    }

    return (
        <form id="login-form" noValidate onSubmit={handleSubmit}>
            <FormField
                name="email"
                label="Почта"
                placeholder="Введите почту"
                className="input-login"
                value={email}
                onChange={(value) => {
                    setEmail(value);
                    clearMessage();
                }}
            />
            <FormField
                name="password"
                label="Пароль"
                placeholder="Введите пароль"
                className="input-pass"
                value={password}
                onChange={(value) => {
                    setPassword(value);
                    clearMessage();
                }}
            />
            <div className="remember">
                <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                />
                <label htmlFor="remember">Запомнить меня</label>
            </div>
            <button type="submit">Войти</button>
            <FormMessage />
        </form>
    );
}
