import { describe, expect, it } from "vitest";
import { validateForm } from "./validation";

describe("Проверка формы входа", () => {
    it.each([
        ["", "123456"],
        ["test@mail.ru", ""],
    ])("сообщает о пустом поле (%s, %s)", (email, password) => {
        expect(validateForm(email, password)).toBe("Заполните все поля");
    });

    it.each(["testmail.ru", "test@mail"])(
        "отклоняет почту с неверным форматом (%s)",
        (email) => {
            expect(validateForm(email, "123456")).toBe(
                "Введите правильную почту",
            );
        },
    );

    it("отклоняет пароль короче шести символов", () => {
        expect(validateForm("test@mail.ru", "12345")).toBe(
            "Пароль должен содержать минимум 6 символов",
        );
    });

    it("отклоняет пароль без цифр", () => {
        expect(validateForm("test@mail.ru", "abcdef")).toBe(
            "Пароль должен содержать хотя бы одну цифру",
        );
    });

    it("принимает почту и пароль из шести символов с цифрой", () => {
        expect(validateForm("test@mail.ru", "abcde1")).toBeNull();
    });
});
