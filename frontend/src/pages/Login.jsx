import React, { useState } from "react";
import API from "../services/api";
import AuthVisual from "./AuthVisual";
import "./Auth.css";

function Login({ onLogin, onSwitch }) {
    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.username.trim() || !form.password) {
            setError("Please enter your username and password.");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                username: form.username.trim(),
                password: form.password
            });

            const { token, user } = response.data;

            if (!token || !user?.id) {
                throw new Error("Invalid login response from server.");
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            onLogin(user);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to login. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <AuthVisual />

            <div className="auth-card login-card">

                <div className="form-label">WELCOME BACK</div>

                <h1>Welcome Back!</h1>

                <p className="auth-subtitle">
                    Sign in to continue your financial journey.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Username</label>

                    <div className="auth-input-wrapper">
                        <span className="input-icon">
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
                            </svg>
                        </span>

                        <input
                            type="text"
                            name="username"
                            placeholder="Enter your username"
                            value={form.username}
                            onChange={handleChange}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="auth-input-wrapper">
                        <span className="input-icon">
                            <svg viewBox="0 0 24 24">
                                <rect x="4" y="10" width="16" height="11" rx="2" />
                                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                            </svg>
                        </span>

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? "◉" : "◎"}
                        </button>
                    </div>

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login to Account →"}
                    </button>

                </form>

                <div className="auth-divider">
                    <span>NEW TO FINANCEFLOW?</span>
                </div>

                <p className="auth-switch">
                    Don't have an account?
                    <span onClick={onSwitch}> Create Account</span>
                </p>

                <div className="auth-footer">
                    🔐 Your financial information is protected.
                </div>

            </div>
        </div>
    );
}

export default Login;