// models/Payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  loan: { type: mongoose.Schema.Types.ObjectId, ref: "Loan" },
  amountPaid: Number,
  paymentDate: { type: Date, default: Date.now }
});

export default mongoose.model("Payment", paymentSchema);
