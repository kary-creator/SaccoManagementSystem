// models/Loan.js
import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },

  loanType: String,
  amount: Number,
  interestRate: Number,
  durationMonths: Number,

  totalPayable: Number,
  balance: Number,

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "Completed", "Defaulted"],
    default: "Pending"
  },

  guarantors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Client" }],

  issuedBy: String, // Sacco officer
  dateIssued: Date
});

export default mongoose.model("Loan", loanSchema);
