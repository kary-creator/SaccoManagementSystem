import Loan from "../models/Loan.js";
import { calculateLoan } from "../utils/interestCalculator.js";

export const createLoan = async (req, res) => {
  const { clientId, amount, months, loanType, guarantors, officer } = req.body;

  const { rate, totalPayable } = calculateLoan(amount, months, loanType);

  const loan = await Loan.create({
    client: clientId,
    loanType,
    amount,
    interestRate: rate * 100,
    durationMonths: months,
    totalPayable,
    balance: totalPayable,
    guarantors,
    issuedBy: officer,
    dateIssued: new Date(),
    status: "Approved"
  });

  res.json(loan);
};
