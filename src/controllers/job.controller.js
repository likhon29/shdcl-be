const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { jobService } = (require = require("../services"));

const addJob = catchAsync(async (req, res) => {
  const job = await jobService.addJob(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: job });
});

const getAllJob = catchAsync(async (req, res) => {
  const job = await jobService.getAllJob();
  res.status(httpStatus.CREATED).json({ success: true, data: job });
});

const getJobById = catchAsync(async (req, res) => {
  const job = await jobService.getJobById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: job });
});

const updateJobById = catchAsync(async (req, res) => {
  const result = await jobService.updateJobById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteJobById = catchAsync(async (req, res) => {
  const result = await jobService.deleteJobById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = {
  addJob,
  getAllJob,
  getJobById,
  updateJobById,
  deleteJobById,
};
