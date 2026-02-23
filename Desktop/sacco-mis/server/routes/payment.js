import express from "express";
import Payment from "../models/Payment.js";
import { updateLoanBalance } from "../utils/updateLoanBalance.js";

const router = express.Router();

router.post("/:loanId", async (req, res) => {
  const { amount } = req.body;
  const { loanId } = req.params;

  await Payment.create({ loan: loanId, amountPaid: amount });
  await updateLoanBalance(loanId, amount);

  res.json({ message: "Payment recorded successfully" });
});

export default router;
