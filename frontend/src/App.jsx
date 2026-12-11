import React, { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import { FinanceProvider } from "./context/FinanceContext";

function App() {

    // Check existing login session
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("user");
            const token = localStorage.getItem("token");

            if (savedUser && token) {
                return JSON.parse(savedUser);
            }

            return null;

        } catch (error) {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            return null;
        }
    });

    const [showRegister, setShowRegister] = useState(false);

    // Handle successful login
    const handleLogin = (userData) => {
        setUser(userData);
        setShowRegister(false);
    };

    // Handle logout
    const handleLogout = () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to log out of FinanceFlow?"
        );

        if (confirmLogout) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setUser(null);
            setShowRegister(false);
        }
    };

    // Show Dashboard after login
    if (user) {
        return (
            <FinanceProvider user={user}>
                <Dashboard
                    user={user}
                    onLogout={handleLogout}
                />
            </FinanceProvider>
        );
    }

    // Show Registration page
    if (showRegister) {
        return (
            <Register
                onSwitch={() => setShowRegister(false)}
            />
        );
    }

    // Show Login page
    return (
        <Login
            onLogin={handleLogin}
            onSwitch={() => setShowRegister(true)}
        />
    );
}

export default App;