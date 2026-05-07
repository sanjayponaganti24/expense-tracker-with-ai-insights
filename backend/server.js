import exp from "express";
import { connect } from "mongoose";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { incomeApp } from "./APIs/income.js";
import { expenseApp } from "./APIs/expense.js";
import { savingsApp } from "./APIs/savings.js";
import { userApp } from "./APIs/userApi.js";
//create express app
const app = exp();
app.use(exp.json());
//call dotenv attributes
config();

//middlewares
app.use(cookieParser());
app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
//route-mounting
app.use("/income-api", incomeApp);
app.use("/expense-api", expenseApp);
app.use("/savings-api", savingsApp);
app.use("/user-api", userApp);

//server and database connection
const connectDB = async () => {
  try {
    await connect(process.env.DB_URL);
    console.log("Database connection os on live ...");
    const port = process.env.PORT;
    app.listen(port, () => console.log("Server is live on ", port));
  } catch (err) {
    console.log("Database connection is falied");
    console.log(err);
  }
};
connectDB();

//Error handling middlewares
app.use((err, req, res, next) => {
  console.log("Error is :", err);
  // console.log("Full error:", JSON.stringify(err, null, 2));
  // ValidationError
  if (err.name === "ValidationError") {
    return res
      .status(400)
      .json({ message: "Error occurred", error: err.message });
  }
  // CastError
  if (err.name === "CastError") {
    return res
      .status(400)
      .json({ message: "Error occurred", error: err.message });
  }
  const errCode = err.code ?? err.cause?.code ?? err.errorResponse?.code;
  const keyValue =
    err.keyValue ?? err.cause?.keyValue ?? err.errorResponse?.keyValue;
  if (errCode === 11000) {
    const field = Object.keys(keyValue)[0];
    const value = keyValue[field];
    return res.status(409).json({
      message: "Error occurred",
      error: `${field} "${value}" already exists`,
    });
  }
  // Send server side error
  res
    .status(500)
    .json({ message: "Error occurred", error: "Server side error" });
});
