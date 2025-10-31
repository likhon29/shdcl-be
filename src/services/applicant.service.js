const Applicant = require("../models/applicant.model");
const { addApplicantToJob } = require("./job.services");
const {Job} = require("../models");

const addApplicant = async (applicantData) => {
  const applicant = await Applicant(applicantData);
  await applicant.save();
  const res = await addApplicantToJob(applicantData.jobId, applicant._id);
  console.log(res);
  return applicant;
};

const getAllApplicant = async () => {
  const applicant = await Applicant.find().sort({ updatedAt: -1 });
  return applicant;
};

const getApplicantById = async (id) => {
  const applicant = await Applicant.findById({ _id: id });
  return applicant;
};

const updateApplicantById = async (id, applicantData) => {
  const result = await Applicant.findByIdAndUpdate(id, applicantData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteApplicantById = async (id,jobId) => {
  const job= await Job.findById(jobId);

  await job.applicants.pull(id)
  await job.save()
  const result = await Applicant.deleteOne({ _id: id });

  return result;
};

module.exports = {
  addApplicant,
  getAllApplicant,
  getApplicantById,
  updateApplicantById,
  deleteApplicantById,
};
