const { Employee, Project } = require("../models");
const Income = require("../models/income.model");

const addIncome = async (incomeData) => {
  const income = await Income(incomeData);
  await income.save();
  return income;
};

const getAllIncome = async () => {
  const income = await Income.find().populate("userId").populate("projectId");
  return income;
};

const getIncomeById = async (id) => {
  const income = await Income.findById({ _id:id }).populate("userId").populate("projectId");
  return income;
};

const updateIncomeById = async (id, incomeData) => {
  const result = await Income.findByIdAndUpdate(
    id,
    incomeData,
    { new: true, runValidators: true }
  );
  return result;
};

const deleteIncomeById = async (id) => {
  const result = await Income.deleteOne({ _id: id });
  return result;
};
const findByDate = async(date) =>{
  const res = await Income.find({date: {$regex:date, $options: 'i'}}).populate("userId").populate("projectId");
  return res;
}
const findByProject = async(name)=>{
    const project = await Project.find({ projectName : { $regex: name, $options: 'i' } });
    const ids= [];
    project.forEach(obj => {
      ids.push(obj._id);
    });
    const result = await Income.find({projectId:ids}).populate("userId").populate("projectId");
    return result;
}

const findByEmployee = async(name)=>{
    const employee = await Employee.find({ name: { $regex: name, $options: 'i' }});
    const ids= [];
    employee.forEach(obj => {
      ids.push(obj._id);
    });
    const result = await Income.find({ userId:ids}).populate("userId").populate("projectId");
    return result;
}
module.exports = {
  addIncome,
  getAllIncome,
  getIncomeById,
  updateIncomeById,
  deleteIncomeById,
  findByDate,
  findByProject,
  findByEmployee,
};