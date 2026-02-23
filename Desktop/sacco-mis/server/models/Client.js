// models/Client.js
import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: String,
  nationalId: { type: String, unique: true },
  phone: String,
  guarantors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Client" }]
});

export default mongoose.model("Client", clientSchema);
