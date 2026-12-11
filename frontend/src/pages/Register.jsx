import React, { useState } from "react";
import API from "../services/api";
import "./Auth.css";

function Register({ onSwitch }) {
    const [form, setForm] = useState({
        username: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [redirecting, setRedirecting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));

        setError("");
        setMessage("");
    };

    // Password strength calculation
    const passwordStrength = () => {
        const password = form.password;
        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        return score;
    };

    const strength = passwordStrength();

    // Registration
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading || redirecting) return;

        setError("");
        setMessage("");

        // Username validation: letters and spaces only
        const namePattern = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

        if (!namePattern.test(form.username.trim())) {
            setError(
                "Username must contain only letters. Numbers and special characters are not allowed."
            );
            return;
        }

        if (form.username.trim().length < 3) {
            setError("Username must contain at least 3 characters.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/auth/register", {
                username: form.username.trim(),
                password: form.password
            });

            setMessage(
                response.data.message ||
                "Account created successfully! Redirecting to login..."
            );

            setRedirecting(true);

            setTimeout(() => {
                onSwitch();
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Icons
    const UserIcon = () => (
        <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
        </svg>
    );

    const LockIcon = () => (
        <svg viewBox="0 0 24 24">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
    );

    const EyeIcon = ({ visible }) => (
        <svg viewBox="0 0 24 24">
            {visible ? (
                <>
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 5 9 7a10 10 0 0 1-3 4" />
                    <path d="M6.2 6.2C3.9 7.7 3 10.2 3 12c0 2 4 7 9 7 1 0 2-.3 2.9-.7" />
                </>
            ) : (
                <>
                    <path d="M3 12s3-7 9-7 9 7 9 7-3 7-9 7-9-7-9-7z" />
                    <circle cx="12" cy="12" r="3" />
                </>
            )}
        </svg>
    );

    return (
        <div className="auth-container register-container">

            <div className="auth-card register-card">

                <h1>Create Your Account</h1>

                <p className="auth-subtitle">
                    Take control of your money and build a smarter financial future.
                </p>

                <form onSubmit={handleSubmit}>

                    {/* Username */}
                    <label>Username</label>

                    <div className="auth-input-wrapper">
                        <span className="input-icon">
                            <UserIcon />
                        </span>

                        <input
                            type="text"
                            name="username"
                            placeholder="Enter your name"
                            value={form.username}
                            onChange={handleChange}
                            minLength="3"
                            pattern="[A-Za-z ]+"
                            title="Please enter letters only"
                            autoComplete="username"
                            required
                        />
                    </div>

                    {/* Password */}
                    <label>Create Password</label>

                    <div className="auth-input-wrapper">
                        <span className="input-icon">
                            <LockIcon />
                        </span>

                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Create a strong password"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            minLength="8"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label="Toggle password visibility"
                        >
                            <EyeIcon visible={showPassword} />
                        </button>
                    </div>

                    {/* Password Strength */}
                    {form.password && (
                        <div className="password-strength">

                            <div className="strength-bars">
                                {[1, 2, 3, 4].map((item) => (
                                    <span
                                        key={item}
                                        className={
                                            item <= strength
                                                ? `strength-active strength-${strength}`
                                                : ""
                                        }
                                    />
                                ))}
                            </div>

                            <small>
                                Password strength: {
                                    strength <= 1 ? "Weak" :
                                    strength === 2 ? "Fair" :
                                    strength === 3 ? "Good" :
                                    "Strong"
                                }
                            </small>

                        </div>
                    )}

                    {/* Confirm Password */}
                    <label>Confirm Password</label>

                    <div className="auth-input-wrapper">
                        <span className="input-icon">
                            <LockIcon />
                        </span>

                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Re-enter your password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            aria-label="Toggle confirm password visibility"
                        >
                            <EyeIcon visible={showConfirmPassword} />
                        </button>
                    </div>

                    {/* Password Match */}
                    {form.confirmPassword && (
                        <p
                            className={
                                form.password === form.confirmPassword
                                    ? "password-match"
                                    : "password-mismatch"
                            }
                        >
                            {form.password === form.confirmPassword
                                ? "✓ Passwords match"
                                : "✕ Passwords do not match"}
                        </p>
                    )}

                    {/* Error and Success Messages */}
                    {error && (
                        <p className="auth-error">{error}</p>
                    )}

                    {message && (
                        <p className="auth-success">{message}</p>
                    )}

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="auth-submit register-submit"
                        disabled={loading || redirecting}
                    >
                        {loading
                            ? "Creating Account..."
                            : redirecting
                                ? "Registration Successful!"
                                : "Create My Account →"}
                    </button>

                </form>


                <p className="auth-switch">
                    Welcome back!  
                    <span onClick={onSwitch}> Sign In</span>
                </p>

                <div className="auth-footer">
                    🔐 Your password is securely hashed before storage.
                </div>

            </div>

        </div>
    );
}

export default Register;
