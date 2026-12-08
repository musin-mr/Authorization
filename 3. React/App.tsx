import { LoginForm } from "./LoginForm";

export function App() {
    return (
        <>
            <header>
                <h2>Вход</h2>
            </header>
            <div className="garland">
                <div className="garland"></div>
            </div>
            <main>
                <section className="login">
                    <p className="top-text">Войдите через почту или соцсети</p>
                    <LoginForm />
                    <div className="social-buttons">
                        <button type="button">Google</button>
                        <button type="button">VK</button>
                    </div>
                </section>
            </main>
            <footer>
                <p>что то будет</p>
            </footer>
        </>
    );
}
