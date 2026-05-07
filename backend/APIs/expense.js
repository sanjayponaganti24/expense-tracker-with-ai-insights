import { verifyToken } from "../middlewares/verify.js";
import { expenseModel } from "../models/expenseModel.js";
import exp from "express";

export const expenseApp = exp.Router();

//add expenses
expenseApp.post("/add-expense", verifyToken(), async (req, res) => {
  const { expense, expenseCategory } = req.body;
  const newExpenseDoc = new expenseModel({
    expense: expense,
    expenseCategory: expenseCategory,
  });
  await newExpenseDoc.save();
  console.log("expense: ", expense, " expenseCategory: ", expenseCategory);
  res.json({ message: "expense added", payload: expense });
});

//get all expenses
expenseApp.get("/get-expense", verifyToken(), async (req, res) => {
  const expenses = await expenseModel.find({});
  if (!expenses) {
    res.status(404).json({ message: "No expenses are added" })
  }
  console.log("expense: ", expenses);
  res.status(200).json({ message: "expenses: ", payload: expenses });
})

