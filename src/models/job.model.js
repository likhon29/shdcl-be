const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");

const jobSchema = mongoose.Schema(
  {
    jobTitle: {
      type: String,
    },
    jobDescription: {
      type: String,
    },
    jobCircularImgUrl: {
      type: String,
    },
    deadline: {
      type: Date,
    },
    vacancy: {
      type: Number,
    },
    jobType: {
      type: String,
      enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
    },
    duration: {
      type: String,
    },
    salary: {
      type: String,
    },
    location: {
      type: String,
    },
    contactNo: {
      type: String,
    },
    email: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    applicants: [
      {
        type: ObjectId,
        ref: "Applicant",
      },
    ],
    status: {
      type: String,
      enum: ["Active", "Deactive"],
      required: true,
    },
  },

  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
