const Query = require("../models/query.model");
const { mailService } = require("../services");

const createQuery = async (queryData) => {
  const query = await Query(queryData);
  await query.save();
  return query;
};

const getAllQuery = async () => {
  const queries = await Query.find().sort({ updatedAt: -1 });
  return queries;
};

const getQueryById = async (id) => {
  const query = await Query.findById({ _id: id });
  return query;
};

const updateQueryById = async (id, queryData) => {
  const result = await Query.findByIdAndUpdate(id, queryData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteQueryById = async (id) => {
  const result = await Query.deleteOne({ _id: id });
  return result;
};

const replyQuery = async (data) => {
  const result = await mailService.sendMailWithGmail(data.body);
  return result;
};

module.exports = {
  createQuery,
  getAllQuery,
  getQueryById,
  deleteQueryById,
  updateQueryById,
  replyQuery,
};
