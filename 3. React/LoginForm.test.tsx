import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "./App";
import { useLoginStore } from "./loginStore";

afterEach(() => {
    cleanup();
    useLoginStore.getState().clearMessage();
    localStorage.clear();
    sessionStorage.clear();
});

describe("Форма входа", () => {
    it("показывает ошибку для пустых полей и убирает её при вводе", async () => {
        const user = userEvent.setup();
        render(<App />);

        await user.click(screen.getByRole("button", { name: "Войти" }));
        expect(screen.getByRole("status").textContent).toBe(
            "Заполните все поля",
        );

        await user.type(screen.getByLabelText("Почта"), "test@mail.ru");
        expect(screen.getByRole("status").textContent).toBe("");
    });

    it("отклоняет неверный пароль", async () => {
        const user = userEvent.setup();
        render(<App />);

        await user.type(screen.getByLabelText("Почта"), "test@mail.ru");
        await user.type(screen.getByLabelText("Пароль"), "654321");
        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByRole("status").textContent).toBe(
            "Неверная почта или пароль",
        );
        expect(sessionStorage.getItem("currentUser")).toBeNull();
    });

    it.each([true, false])("выполняет вход с галочкой %s", async (remember) => {
        const user = userEvent.setup();
        localStorage.setItem("savedEmail", "old@mail.ru");
        render(<App />);

        await user.type(screen.getByLabelText("Почта"), "test@mail.ru");
        await user.type(screen.getByLabelText("Пароль"), "123456");
        if (remember) {
            await user.click(
                screen.getByRole("checkbox", { name: "Запомнить меня" }),
            );
        }
        await user.click(screen.getByRole("button", { name: "Войти" }));

        expect(screen.getByRole("status").textContent).toBe(
            "Вы успешно вошли!",
        );
        expect(sessionStorage.getItem("currentUser")).toBe("test@mail.ru");
        expect(localStorage.getItem("savedEmail")).toBe(
            remember ? "test@mail.ru" : null,
        );
    });
});
