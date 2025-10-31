const mongoose = require("mongoose");
const { ObjectId } = require("mongodb");

const teamSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    education: [
      {
        degreeName: {
          type: String,
        },
        description: {
          type: String,
        },
        result: {
          type: String,
        },
      },
    ],
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    fbLink: {
      type: String,
    },
    imgUrl: {
      type: String,
      required: true,
    },
    bloodType: {
      type: String,
    },
    dob: {
      type: Date,
    },
    role: {
      type: String,
    },
    status: {
      type: String,
      default: "Active",
    },
    priority: {
      type: Number,
    },
    userId: {
      type: ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Team = mongoose.model("Team", teamSchema);

module.exports = Team;
