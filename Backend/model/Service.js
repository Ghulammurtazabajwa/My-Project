import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, require: true },
    category: { type: String, require: true },
    price: { type: String, required: true },
    duration: { type: String, required: true },
    features: { type: String, require: true },
    popular: { type: String, require: true },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
