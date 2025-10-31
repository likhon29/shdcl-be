const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { employeeService } = (require = require("../services"));

const addEmployee = catchAsync(async (req, res) => {
  const employee = await employeeService.newEmployee(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: employee });
});

const getAllEmployee = catchAsync(async (req, res) => {
  const employee = await employeeService.getAllEmployee();
  res.status(httpStatus.CREATED).json({ success: true, data: employee });
});

const getEmployeeById = catchAsync(async (req, res) => {
  const employee = await employeeService.getEmployeeById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: employee });
});

const updateEmployeeById = catchAsync(async (req, res) => {
  const result = await employeeService.updateEmployeeById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteEmployeeById = catchAsync(async (req, res) => {
  const result = await employeeService.deleteEmployeeById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const findByEmployee = catchAsync(async (req, res) => {
  const result = await employeeService.findByEmployee(req.params.name);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const findMyHistory = catchAsync(async (req, res)=>{
  const result = await employeeService.findMyHistory(req.body.id, req.body.date);
  res.status(httpStatus.CREATED).json({ success: true, data: result});
});

const createUser = catchAsync(async (req, res)=>{
  const result = await employeeService.createUser(req.body.email, req.body.password);
  res.status(httpStatus.CREATED).json({
    success: true,
    message: `Account Created Successfully. Wait for Verification`,
    data: result,
  });
})

module.exports = {
  addEmployee,
  getAllEmployee,
  getEmployeeById,
  updateEmployeeById,
  deleteEmployeeById,
  findByEmployee,
  findMyHistory,
  createUser,
};
