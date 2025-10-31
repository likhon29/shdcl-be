const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { mailService } = require("../services");
// const { jobService } = (require = require("../services"));

// const addJob = catchAsync(async (req, res) => {
//   const job = await jobService.addJob(req.body);
//   res.status(httpStatus.CREATED).json({ success: true, data: job });
// });

const sendTestMail = catchAsync(async (req, res) => {
  const result = await mailService.sendMailWithGmail(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = { sendTestMail };
