import mongoose from "mongoose";

const customPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    baseplan: {
      type: String,
      required: true,
      trim: true,
    },
    addons: {
      type: [String],
      default: [],
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const CustomPlan = mongoose.model("CustomPlan", customPlanSchema);

export default CustomPlan;
