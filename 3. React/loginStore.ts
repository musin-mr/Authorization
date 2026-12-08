import { create } from "zustand";
import { validateForm } from "./validation";

interface LoginState {
    message: string;
    success: boolean;
    clearMessage: () => void;
    login: (email: string, password: string, remember: boolean) => void;
}

export const useLoginStore = create<LoginState>((set) => ({
    message: "",
    success: false,
    clearMessage: () => set({ message: "", success: false }),
    login(email, password, remember) {
        email = email.trim();
        const error = validateForm(email, password);

        if (error) {
            set({ message: error, success: false });
            return;
        }

        if (email !== "test@mail.ru" || password !== "123456") {
            set({ message: "Неверная почта или пароль", success: false });
            return;
        }

        if (remember) {
            localStorage.setItem("savedEmail", email);
        } else {
            localStorage.removeItem("savedEmail");
        }

        sessionStorage.setItem("currentUser", email);
        set({ message: "Вы успешно вошли!", success: true });
    },
}));
