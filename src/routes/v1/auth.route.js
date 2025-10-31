const express = require("express");
const { authController } = require("../../controllers");

const router = express.Router();

router.post("/login", authController.login);
router.post("/employee-login", authController.employeeLogin);
router.post("/register", authController.register);
router.post("/verify-otp", authController.verifyOTP);
router.post("/forget-password", authController.forgetPassword);
router.post("/reset-password", authController.resetPassword);
router.post("/change-password", authController.changePassword);
module.exports = router;
