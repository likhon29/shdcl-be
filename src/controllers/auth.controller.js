const httpStatus = require("http-status");
const ApiError = require("../utils/ApiError");
const catchAsync = require("../utils/catchAsync");
const Admin = require("../models/admin.model");
const { tokenService, authService } = require("../services");
const { sendOTP } = require("../services/mail.service");
const User = require("../models/user.model");

const employeeLogin = catchAsync(async (req, res) => {
  const { email, password, medium, fcmToken } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No User Found");
  }
  const passMatched = await user.comparePassword(password);

  if (!passMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "provide correct password");
  }

  const token = await tokenService.generateAuthTokens(user);
  await user.save();

  // user.fcmToken =fcmToken;
  // await user.save();
  user.password = undefined;

  res.status(httpStatus.OK).json({ success: true, data: { user, token } });
});

const login = catchAsync(async (req, res) => {
  const { email, password, medium, fcmToken } = req.body;
  const user = await Admin.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No Admin Found");
  }
  const passMatched = await user.comparePassword(password);

  if (!passMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "provide correct password");
  }

  const token = await tokenService.generateAuthTokens(user);
  await user.save();

  // user.fcmToken =fcmToken;
  // await user.save();
  user.password = undefined;

  res.status(httpStatus.CREATED).json({ success: true, data: { user, token } });
});

const register = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  let user = await Admin.findOne({ email });

  if (user) {
    //&& user.isVerified
    throw new ApiError(
      400,
      "An active user with this email address already exists!"
    );
  }

  if (!user) {
    user = new Admin(req.body);
    await user.save();
  }
  const token = await tokenService.generateAuthTokens(user);
  user.password = undefined;
  res.status(httpStatus.CREATED).json({
    success: true,
    message: `Account Create Successfully. Wait for Verification`,
    data: { user, token },
  });
});

const verifyOTP = catchAsync(async (req, res) => {
  console.log(req.body);
  const { email, otp } = req.body;
  console.log(otp);
  const user = await Admin.findOne({ email });

  if (!user) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      "User not found with this email address"
    );
  }

  const otpExpired = user.otpExpires < new Date();

  if (otpExpired) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "OTP expired");
  }

  const otpMatched = user.resetOtp === otp;

  if (!otpMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Wrong OTP!");
  }

  // user.isVerified = true;

  user.otp = undefined;
  user.otpExpires = undefined;

  await user.save();

  const token = await tokenService.generateAuthTokens(user);

  user.password = undefined;

  res.status(httpStatus.CREATED).send({
    success: true,
    data: {
      user,
      token,
    },
  });
});

const forgetPassword = catchAsync(async (req, res) => {
  const { email } = req.body;

  const user = await Admin.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No User found with this email!");
  }

  // create otp
  const { otp, otpExpires } = authService.generateOTP();
  // save otp
  user.resetOtp = otp;
  user.resetOtpExpires = otpExpires;
  await user.save();

  // send otp
  const response = await sendOTP(email, otp);

  res.status(200).json({
    success: true,
    message: `OTP sent to ${email}`,
  });
});

const resetPassword = catchAsync(async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await Admin.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No User with this email number found!");
  }

  if (!user.resetOtp) {
    throw new ApiError(404, "You are not allowed to reset your password");
  }

  const otpExpired = user.resetOtpExpires < new Date();

  if (otpExpired) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "OTP expired");
  }

  const otpMatched = user.resetOtp === otp;

  if (!otpMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Wrong OTP!");
  }

  Object.assign(user, { password: newPassword });

  user.resetOtp = undefined;
  user.resetOtpExpires = undefined;

  await user.save();

  res.status(200).json({
    success: true,
    message: `Password reset successful`,
  });
});
const changePassword = catchAsync(async (req, res) => {
  const { email, password, newPassword } = req.body;

  const user = await Admin.findOne({ email });

  if (!user) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "User Not Found");
  }

  const passwordMatched = await user.comparePassword(password);

  if (!passwordMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Password not matched");
  }

  Object.assign(user, { password: newPassword });
  await user.save();
  res.status(200).json({ success: true, message: "Password changed" });
});

module.exports = {
  employeeLogin,
  login,
  register,
  verifyOTP,
  forgetPassword,
  resetPassword,
  changePassword,
};
