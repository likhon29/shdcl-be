const { Employee, Project } = require("../models");
const Expense = require("../models/expense.model");

const addExpense = async (expenseData) => {
  console.log(expenseData);
  const expense = await Expense(expenseData);
  await expense.save();
  return expense;
};

const getAllExpense = async () => {
  const expense = await Expense.find().populate("userId").populate("projectId");
  return expense;
};

const getExpenseById = async (id) => {
  const expense = await Expense.findById({ _id: id })
    .populate("userId")
    .populate("projectId");
  return expense;
};

const updateExpenseById = async (id, expenseData) => {
  const result = await Expense.findByIdAndUpdate(id, expenseData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteExpenseById = async (id) => {
  const result = await Expense.deleteOne({ _id: id });
  return result;
};
const findByDate = async (date) => {
  const res = await Expense.find({ date: { $regex: date, $options: "i" } })
    .populate("userId")
    .populate("projectId");
  return res;
};
const findByProject = async (name) => {
  const project = await Project.find({
    projectName: { $regex: name, $options: "i" },
  });
  const ids = [];
  project.forEach((obj) => {
    ids.push(obj._id);
  });
  const result = await Expense.find({ projectId: ids })
    .populate("userId")
    .populate("projectId");
  return result;
};

const findByEmployee = async (name) => {
  const employee = await Employee.find({
    name: { $regex: name, $options: "i" },
  });
  const ids = [];
  employee.forEach((obj) => {
    ids.push(obj._id);
  });
  const result = await Expense.find({ userId: ids })
    .populate("userId")
    .populate("projectId");
  return result;
};

module.exports = {
  addExpense,
  getAllExpense,
  getExpenseById,
  updateExpenseById,
  deleteExpenseById,
  findByDate,
  findByProject,
  findByEmployee,
};
