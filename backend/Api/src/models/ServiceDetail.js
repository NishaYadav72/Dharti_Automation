import mongoose from "mongoose";

const serviceDetailSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model("ServiceDetail", serviceDetailSchema);
