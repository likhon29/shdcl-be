const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");
const Team = require("./team.model");
const Project = require("./project.model");

const incomeSchema = mongoose.Schema(
  {
    userId: {
      type: ObjectId,
      ref: Team,
    },
    projectId: {
      type: ObjectId,
      ref: Project,
    },
    date: {
      type: String,
      required: [true, "date shouldn't be empty"],
    },
    income: [
      {
        title: {
          type: String,
          required: [true, "title is required"],
        },
        amount: {
          type: Number,
        },
        description: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Income = mongoose.model("Income", incomeSchema);
module.exports = Income;
