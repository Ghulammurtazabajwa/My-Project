import mongoose from "mongoose";
import validator from "validator";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 2 },
    email: {
      type: String,
      required: true,
      validate: [validator.isEmail, "Invalid email"],
    },
    phone: String,
    subject: { type: String, required: true, maxlength: 100 },
    message: { type: String, required: true, minlength: 10 },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    status: { type: String, enum: ["pending", "resolved"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
