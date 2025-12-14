const express = require("express");
const Expense = require("../models/Expense");
const router = express.Router();

router.post("/", async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.json(expense);
});

router.get("/:groupId", async (req, res) => {
  const expenses = await Expense.find({
    groupId: req.params.groupId
  });
  res.json(expenses);
});

module.exports = router;
