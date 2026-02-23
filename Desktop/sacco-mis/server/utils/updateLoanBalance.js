// utils/updateLoanBalance.js
import Loan from "../models/Loan.js";

export async function updateLoanBalance(loanId, paymentAmount) {
  const loan = await Loan.findById(loanId);

  if (!loan) throw new Error("Loan not found");

  if (paymentAmount > loan.balance) {
    throw new Error("Overpayment not allowed");
  }

  loan.balance -= paymentAmount;

  if (loan.balance === 0) {
    loan.status = "Completed";
  }

  await loan.save();
}
