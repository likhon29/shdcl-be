const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { incomeService } = (require = require("../services"));

const addIncome = catchAsync(async (req, res) => {
  const income = await incomeService.addIncome(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: income });
});

const getAllIncome = catchAsync(async (req, res) => {
  const income = await incomeService.getAllIncome();
  res.status(httpStatus.CREATED).json({ success: true, data: income });
});

const getIncomeById = catchAsync(async (req, res) => {
  const income = await incomeService.getIncomeById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: income });
});

const updateIncomeById = catchAsync(async (req, res) => {
  const result = await incomeService.updateIncomeById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteIncomeById = catchAsync(async (req, res) => {
  const result = await incomeService.deleteIncomeById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const findByEmployee = catchAsync(async (req, res) => {
    const result = await incomeService.findByEmployee(req.params.name);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

  const findByProject = catchAsync(async (req, res) => {
    const result = await incomeService.findByProject(req.params.name);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

  const findByDate = catchAsync(async (req, res) => {
    const result = await incomeService.findByDate(req.params.date);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

module.exports = {
  addIncome,
  getAllIncome,
  getIncomeById,
  updateIncomeById,
  deleteIncomeById,
  findByDate,
  findByEmployee,
  findByProject,
};
