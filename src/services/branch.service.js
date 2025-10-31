const Branch = require("../models/branch.model");

const addBranch = async (branchData) => {
  const branch = await Branch(branchData);
  await branch.save();
  return branch;
};

const getAllBranch = async () => {
  const branch = await Branch.find().sort({ updatedAt: -1 });
  return branch;
};

const getBranchById = async (id) => {
  const branch = await Branch.findById({ _id:id });
  return branch;
};

const updateBranchById = async (id, branchData) => {
  const result = await Branch.findByIdAndUpdate(
    id,
    branchData,
    { new: true, runValidators: true }
  );
  return result;
};

const deleteBranchById = async (id) => {
  const result = await Branch.deleteOne({ _id: id });
  return result;
};

module.exports = {
  addBranch,
  getAllBranch,
  getBranchById,
  updateBranchById,
  deleteBranchById,
};