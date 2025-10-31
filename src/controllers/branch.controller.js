const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { branchService } = (require = require("../services"));

const addBranch = catchAsync(async (req, res) => {
  const branch = await branchService.addBranch(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: branch });
});

const getAllBranch = catchAsync(async (req, res) => {
  const branch = await branchService.getAllBranch();
  res.status(httpStatus.CREATED).json({ success: true, data: branch });
});

const getBranchById = catchAsync(async (req, res) => {
  const branch = await branchService.getBranchById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: branch });
});

const updateBranchById = catchAsync(async (req, res) => {
  const result = await branchService.updateBranchById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteBranchById = catchAsync(async (req, res) => {
  const result = await branchService.deleteBranchById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = {
  addBranch,
  getAllBranch,
  getBranchById,
  updateBranchById,
  deleteBranchById,
};
