import { verifyToken } from "../middlewares/verify.js";
import { incomeModel } from "../models/incomeModel.js";
import exp from "express";

export const incomeApp = exp.Router();

incomeApp.post("/income", verifyToken(), async (req, res) => {
  const income = req.body;
  const newIncomeDoc = new incomeModel(income);
  await newIncomeDoc.save();
  console.log("Income: ", income);
  res.json({ message: "income added", payload: income });
});

//get all income entries
incomeApp.get("/income", verifyToken(), async (req, res) => {
  const incomes = await incomeModel.find({});
  res.status(200).json({ message: "incomes", payload: incomes ?? [] });
});
