const Project = require("../models/project.model");

const addProject = async (projectData) => {
  const project = await Project(projectData);
  await project.save();
  return project;
};

const getAllProject = async () => {
  const projects = await Project.find().sort({ updatedAt: -1 });
  return projects;
};

const getProjectById = async (id) => {
  const project = await Project.findById({ _id:id });
  return project;
};

const updateProjectById = async (id, projectData) => {
  console.log(id, projectData);
  const result = await Project.findByIdAndUpdate(
    id,
    projectData,
    { new: true, runValidators: true }
  );
  return result;
};

const deleteProjectById = async (id) => {
  const result = await Project.deleteOne({ _id: id });
  return result;
};

module.exports = {
  addProject,
  getAllProject,
  getProjectById,
  updateProjectById,
  deleteProjectById,
};