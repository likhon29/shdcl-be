const { tokenService, employeeService } = require(".");
const { User } = require("../models");
const Team = require("../models/team.model");
const ApiError = require("../utils/ApiError");

const login = async (email, password) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "No User Found");
  }
  const passMatched = await user.comparePassword(password);

  if (!passMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "provide correct password");
  }

  const token = await tokenService.generateAuthTokens(user);
  await user.save();

  user.password = undefined;

  return { user, token };
};

const findAllUser = async () => {
  const result = await User.find().populate("employeeId");
  return result;
};

const findUserById = async (id) => {
  const user = await User.find({ _id: id });
  return user;
};

const deleteUserById = async (id) => {
  const employee = await Team.findOne({ userId: id });

  await Team.findByIdAndUpdate(
    employee?._id,
    { userId: null },
    {
      new: true,
      runValidators: true,
    }
  );

  const result = await User.deleteOne({ _id: id });

  return result;
};

module.exports = {
  login,
  findUserById,
  deleteUserById,
  findAllUser,
};
