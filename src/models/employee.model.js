const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");

const employeeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    userId:{
      type:String,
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
    },
    priority: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
