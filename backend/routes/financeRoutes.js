const express = require("express");

const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// All finance routes require authentication
router.use(authMiddleware);

// GET ALL TRANSACTIONS
router.get("/transactions", async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.json(transactions);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve transactions"
        });
    }
});

// ADD TRANSACTION
router.post("/transactions", async (req, res) => {
    try {
        const { title, category, amount, date, type } = req.body;

        if (
            !title ||
            !category ||
            !date ||
            !["Income", "Expense"].includes(type) ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide valid transaction details"
            });
        }

        const transaction = await Transaction.create({
            user: req.userId,
            title,
            category,
            amount: Number(amount),
            date,
            type
        });

        res.status(201).json(transaction);

    } catch (error) {
        res.status(500).json({
            message: "Unable to save transaction"
        });
    }
});

// GET ALL BUDGETS
router.get("/budgets", async (req, res) => {
    try {
        const budgets = await Budget.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.json(budgets);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve budgets"
        });
    }
});

// ADD BUDGET
router.post("/budgets", async (req, res) => {
    try {
        const { category, amount, month } = req.body;

        if (
            !category ||
            !month ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide valid budget details"
            });
        }

        const budget = await Budget.create({
            user: req.userId,
            category,
            amount: Number(amount),
            month
        });

        res.status(201).json(budget);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "A budget for this category and month already exists"
            });
        }

        res.status(500).json({
            message: "Unable to save budget"
        });
    }
});

module.exports = router;