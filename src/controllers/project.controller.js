const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { projectService } = (require("../services"));

const addProject = catchAsync(async (req, res) => {
  const project = await projectService.addProject(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: project });
});

const getAllProject = catchAsync(async (req, res) => {
  const project = await projectService.getAllProject();
  res.status(httpStatus.OK).json({ success: true, data: project });
});

const getProjectById = catchAsync(async (req, res) => {
  const project = await projectService.getProjectById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: project });
});

const updateProjectById = catchAsync(async (req, res) => {
  const result = await projectService.updateProjectById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteProjectById = catchAsync(async (req, res) => {
  const result = await projectService.deleteProjectById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = {
  addProject,
  getAllProject,
  getProjectById,
  updateProjectById,
  deleteProjectById,
};
