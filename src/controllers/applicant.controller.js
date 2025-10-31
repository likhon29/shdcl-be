const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { applicantService } = (require = require("../services"));

const addApplicant = catchAsync(async (req, res) => {
  const applicant = await applicantService.addApplicant(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: applicant });
});

const getAllApplicant = catchAsync(async (req, res) => {
  const applicant = await applicantService.getAllApplicant();
  res.status(httpStatus.CREATED).json({ success: true, data: applicant });
});

const getApplicantById = catchAsync(async (req, res) => {
  const applicant = await applicantService.getApplicantById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: applicant });
});

const updateApplicantById = catchAsync(async (req, res) => {
  const result = await applicantService.updateApplicantById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteApplicantById = catchAsync(async (req, res) => {
  const {jobId}=req.query
  const result = await applicantService.deleteApplicantById(req.params.id,jobId);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = {
  addApplicant,
  getAllApplicant,
  getApplicantById,
  updateApplicantById,
  deleteApplicantById,
};
