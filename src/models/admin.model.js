const validator = require("validator");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminSchema = mongoose.Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
      trim: true,
      required: true,
      unique: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Not a valid email");
        }
      },
    },
    password: {
      type: String,
      required: [true, "Provide a password"],
    },
    role: {
      type: String,
      default: "admin",
    },
    otp: {
      type: String,
    },
    otpExpires: {
      type: Date,
    },
    resetOtp: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

adminSchema.methods.comparePassword = async function (password) {
  const user = this;
  return bcrypt.compare(password, user.password);
};

adminSchema.pre("save", async function (next) {
  const user = this;
  if (user.isModified("password")) {
    user.password = await bcrypt.hash(user.password, 8);
  }
  next();
});

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
