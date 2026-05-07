import exp from "express";
import { verifyToken } from "../middlewares/verify.js";
import { incomeModel } from "../models/incomeModel.js";
import { expenseModel } from "../models/expenseModel.js";

export const savingsApp = exp.Router();

savingsApp.get("/get-savings", verifyToken(), async (req, res, next) => {

  //get all income and expense documents
  const incomes = await incomeModel.find({});
  const expenses = await expenseModel.find({});

  //Calculate Total Income
  const totalIncome = incomes.reduce(
    (sum, doc) => sum + (Number(doc.income) || 0),
    0
  );

  //Calculate Total Expense
  const totalExpense = expenses.reduce(
    (sum, doc) => sum + (Number(doc.expense) || 0),
    0
  );

  //Calculate Net Savings
  const totalSavings = totalIncome - totalExpense;

  //Send Response
  res.status(200).json({
    message: "Savings calculated successfully",
    payload: {
      totalIncome,
      totalExpense,
      totalSavings,
    },
  });

});
