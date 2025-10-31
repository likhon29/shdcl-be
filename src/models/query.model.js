const mongoose = require("mongoose");

const querySchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Provide Full Name"],
    },
    email: {
      type: String,
      required: [true, "Provide Email"],
    },
    subject: {
      type: String,
      required: [true, "Provide Email"],
    },
    message: {
      type: String,
      required: [true, "Provide Messgae"],
    },
    isReplied: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Query = mongoose.model("Query", querySchema);
module.exports = Query;
