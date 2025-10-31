const randomString = require("randomstring");
const moment = require("moment");
const config = require("../config/config");
const Admin = require("../models/admin.model");
const ApiError = require("../utils/ApiError");

const generateOTP = () => {
  // Generate random OTP
  const otp = randomString.generate({
    length: 6,
    charset: "numeric",
  });

  const otpExpires = moment().add(config.OTP_EXPIRATION_HOURS, "hours");

  return { otp, otpExpires };
};

const sendOTP = async (email, otp) => {
  const user = await Admin.find({ email });
  if (!user) {
    throw new ApiError(404, "No Admin Found with this email");
  }
  // Send the SMS with OTP
  const data = await client.messages.create({
    body: `Your Urgent Qatar OTP is: ${otp}. It will expire in 6 hours.`,
    from: config.TWILIO_PHONE_NUMBER,
    to: phone,
  });

  return data;
};

module.exports = {
  generateOTP,
  sendOTP,
};
