const Job = require("../models/job.model");

const addJob = async (jobData) => {
  const job = await Job(jobData);
  await job.save();
  return job;
};

const getAllJob = async () => {
  const jobs = await Job.find().sort({ updatedAt: -1 });
  return jobs;
};

const getJobById = async (id) => {
  const job = await Job.findById({ _id: id }).populate("applicants");
  return job;
};

const updateJobById = async (id, jobData) => {
  // console.log(id, jobData);
  const result = await Job.findByIdAndUpdate(id, jobData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteJobById = async (id) => {
  const result = await Job.deleteOne({ _id: id });
  return result;
};
const addApplicantToJob = async (jobId, applicantId) => {
  const job = await Job.findByIdAndUpdate(
    jobId,
    { $push: { applicants: [applicantId] } },
    { new: true, runValidators: true }
  );

  return job;
};
module.exports = {
  addJob,
  getAllJob,
  getJobById,
  updateJobById,
  deleteJobById,
  addApplicantToJob,
};
