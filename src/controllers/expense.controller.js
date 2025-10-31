const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { expenseService } = (require = require("../services"));

const addExpense = catchAsync(async (req, res) => {
  const expense = await expenseService.addExpense(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: expense });
});

const getAllExpense = catchAsync(async (req, res) => {
  const expense = await expenseService.getAllExpense();
  res.status(httpStatus.CREATED).json({ success: true, data: expense });
});

const getExpenseById = catchAsync(async (req, res) => {
  const expense = await expenseService.getExpenseById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: expense });
});

const updateExpenseById = catchAsync(async (req, res) => {
  const result = await expenseService.updateExpenseById(
    req.params.id,
    req.body
  );
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteExpenseById = catchAsync(async (req, res) => {
  const result = await expenseService.deleteExpenseById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const findByEmployee = catchAsync(async (req, res) => {
    const result = await expenseService.findByEmployee(req.params.name);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

  const findByProject = catchAsync(async (req, res) => {
    const result = await expenseService.findByProject(req.params.name);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

  const findByDate = catchAsync(async (req, res) => {
    const result = await expenseService.findByDate(req.params.date);
    res.status(httpStatus.CREATED).json({ success: true, data: result });
  });

module.exports = {
  addExpense,
  getAllExpense,
  getExpenseById,
  updateExpenseById,
  deleteExpenseById,
  findByEmployee,
  findByProject,
  findByDate,
};
