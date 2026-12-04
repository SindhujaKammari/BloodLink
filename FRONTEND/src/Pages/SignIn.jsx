import { useState } from "react";
import "./SignIn.css";

const supportedEmail = /^[^\s@]+@(gmail\.com|outlook\.com)$/i;

export default function SignIn() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setMessage("");

        if (!supportedEmail.test(email.trim())) {
            setError("Error: use a gmail.com or outlook.com address.");
            return;
        }

        setError("");
        setMessage("Email format accepted. Sign-in is not configured in this demo.");
    }

    function handleEmailChange(event) {
        setEmail(event.target.value);
        setError("");
        setMessage("");
    }

    return (
        <main className="signin-page">
            <section className="signin-card" aria-labelledby="signin-heading">
                <svg className="signin-drop" viewBox="0 0 64 80" aria-hidden="true">
                    <path d="M32 2C32 2 4 35 4 51a28 28 0 0 0 56 0C60 35 32 2 32 2Z" />
                </svg>
                <h2 id="signin-heading">Sign in to BloodLink</h2>
                <p className="signin-intro">Enter your email to continue.</p>

                <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="signin-email">Email address</label>
                    <input
                        id="signin-email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@gmail.com"
                        value={email}
                        onChange={handleEmailChange}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? "signin-error" : "signin-hint"}
                    />
                    {error ? (
                        <p className="signin-error" id="signin-error" role="alert">
                            <span aria-hidden="true">▲</span> {error}
                        </p>
                    ) : (
                        <p className="signin-hint" id="signin-hint">
                            Use a gmail.com or outlook.com address.
                        </p>
                    )}
                    {message && <p className="signin-success" role="status">{message}</p>}
                    <button className="signin-submit" type="submit">Continue</button>
                </form>

                <p className="signin-demo">
                    Demo sign-in: this version only checks the email format. It does not verify
                    who you are.
                </p>
            </section>
        </main>
    );
}
