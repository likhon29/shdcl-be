const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;
const applicantSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    phone: {
      type: String,
    },
    cvLink: {
      type: String,
    },
    summary: {
      type: String,
    },
    photo: {
      type: String,
    },
    jobId: {
      type: ObjectId,
      ref: "Job",
    },
  },
  {
    timestamps: true,
  }
);

const Applicant = mongoose.model("Applicant", applicantSchema);

module.exports = Applicant;
