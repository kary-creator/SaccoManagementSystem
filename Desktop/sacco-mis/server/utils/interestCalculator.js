// utils/interestCalculator.js
export function calculateLoan(amount, months, loanType) {
  let rate = loanType === "School Fees Loan" ? 0.10 : 0.12;

  const interest = amount * rate * (months / 12);
  const totalPayable = amount + interest;

  return { rate, interest, totalPayable };
}
