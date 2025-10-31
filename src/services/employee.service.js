const { Expense, Income, User } = require("../models");
const Employee = require("../models/employee.model");
const Team = require("../models/team.model");
const ApiError = require("../utils/ApiError");
const { sendPassword } = require("./mail.service");

const newEmployee = async (employeeData) => {
  const { priority, name, designation, email, phone, imgUrl, status } =
    employeeData;
  const existingEmployee = await Team.findOne({ priority });

  if (existingEmployee) {
    await Team.updateMany(
      {
        priority: { $gte: priority },
      },
      {
        $inc: { priority: 1 },
      }
    );
    const employee = await Team(employeeData);
    await employee.save();
    return employee;
  } else {
    const employee = await Team(employeeData);
    await employee.save();
    return employee;
  }
};

const getAllEmployee = async () => {
  const employees = await Team.find().sort({ priority: 1 });
  return employees;
};

const getEmployeeById = async (id) => {
  const employee = await Team.findById({ _id: id });
  return employee;
};

const updateEmployeeById = async (id, employeeData) => {
  console.log(id, employeeData);
  const result = await Team.findByIdAndUpdate(id, employeeData, {
    new: true,
    runValidators: true,
  });
  await Team.updateMany(
    {
      priority: { $gt: employeeData?.priority },
    },
    {
      $inc: { priority: 1 },
    }
  );
  return result;
};

const deleteEmployeeById = async (id) => {
  const result = await Team.deleteOne({ _id: id });
  const user = await User.findOne({ employeeId: id });
  if (user) {
    Object.assign(user, { isDeleted: true, employeeId: null });
    await user.save();
  }

  console.log(result);
  return result;
};

const findByEmployee = async (name) => {
  const result = await Employee.find({ name: { $regex: name, $options: "i" } });
  return result;
};

const findMyHistory = async (id, date) => {
  const result1 = await Income.find({
    $and: [{ userId: id }, { date: { $regex: date, $options: "i" } }],
  })
    .populate("userId")
    .populate("projectId");
  const result2 = await Expense.find({
    $and: [{ userId: id }, { date: { $regex: date, $options: "i" } }],
  })
    .populate("userId")
    .populate("projectId");
  const result = {
    incomeData: result1,
    expenseData: result2,
  };

  return result;
};

const createUser = async (email, password) => {
  let employee = await Team.findOne({ email });
  if (!employee) {
    //&& user.isVerified
    throw new ApiError(400, "No employee with this email address is exist!");
  } else if (await User.findOne({ email })) {
    throw new ApiError(400, "An User with this mail already exists");
  } else {
    const data = {
      email: email,
      password: password,
      employeeId: employee._id,
    };
    const user = new User(data);
    await user.save();
    user.password = undefined;
    Object.assign(employee, { userId: user._id });
    await employee.save();
    const response = await sendPassword(email, password);
    return user;
  }
};

module.exports = {
  getAllEmployee,
  getEmployeeById,
  updateEmployeeById,
  deleteEmployeeById,
  newEmployee,
  findByEmployee,
  findMyHistory,
  createUser,
};
