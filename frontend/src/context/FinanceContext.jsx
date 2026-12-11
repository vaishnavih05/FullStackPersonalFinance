import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import API from "../services/api";

const FinanceContext = createContext();

export function FinanceProvider({ children, user }) {

    const [transactions, setTransactions] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load financial records from MongoDB
    useEffect(() => {

        let active = true;

        const loadFinanceData = async () => {

            if (!user?.id) {
                setTransactions([]);
                setBudgets([]);
                setLoading(false);
                setError("");
                return;
            }

            setLoading(true);
            setError("");

            // Clear previous user's records while loading
            setTransactions([]);
            setBudgets([]);

            try {

                const [
                    transactionResponse,
                    budgetResponse
                ] = await Promise.all([
                    API.get("/finance/transactions"),
                    API.get("/finance/budgets")
                ]);

                if (!active) return;

                const transactionData = Array.isArray(
                    transactionResponse.data
                )
                    ? transactionResponse.data
                    : [];

                const budgetData = Array.isArray(
                    budgetResponse.data
                )
                    ? budgetResponse.data
                    : [];

                setTransactions(
                    transactionData.map(item => ({
                        ...item,
                        id: item._id
                    }))
                );

                setBudgets(
                    budgetData.map(item => ({
                        ...item,
                        id: item._id
                    }))
                );

            } catch (err) {

                if (active) {

                    setTransactions([]);
                    setBudgets([]);

                    setError(
                        err.response?.data?.message ||
                        "Unable to load your financial records. Please try again."
                    );

                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        loadFinanceData();

        return () => {
            active = false;
        };

    }, [user?.id]);

    // Add Income or Expense
    const addTransaction = async (transaction) => {

        try {

            const response = await API.post(
                "/finance/transactions",
                transaction
            );

            const newTransaction = {
                ...response.data,
                id: response.data._id
            };

            setTransactions(previous => [
                newTransaction,
                ...previous
            ]);

            return newTransaction;

        } catch (err) {

            throw new Error(
                err.response?.data?.message ||
                "Unable to save transaction. Please try again."
            );

        }
    };

    // Add Budget
    const addBudget = async (budget) => {

        try {

            const response = await API.post(
                "/finance/budgets",
                budget
            );

            const newBudget = {
                ...response.data,
                id: response.data._id
            };

            setBudgets(previous => [
                newBudget,
                ...previous
            ]);

            return newBudget;

        } catch (err) {

            throw new Error(
                err.response?.data?.message ||
                "Unable to save budget. Please try again."
            );

        }
    };

    // Calculate Total Income
    const totalIncome = transactions
        .filter(item => item.type === "Income")
        .reduce(
            (total, item) => total + Number(item.amount),
            0
        );

    // Calculate Total Expenses
    const totalExpenses = transactions
        .filter(item => item.type === "Expense")
        .reduce(
            (total, item) => total + Number(item.amount),
            0
        );

    // Calculate Available Balance
    const balance = totalIncome - totalExpenses;

    return (

        <FinanceContext.Provider
            value={{

                transactions,
                budgets,

                addTransaction,
                addBudget,

                totalIncome,
                totalExpenses,
                balance,

                loading,
                error

            }}
        >

            {children}

        </FinanceContext.Provider>

    );
}

// Custom Hook
export function useFinance() {

    const context = useContext(FinanceContext);

    if (!context) {
        throw new Error(
            "useFinance must be used inside FinanceProvider"
        );
    }

    return context;
}