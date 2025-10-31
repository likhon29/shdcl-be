const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { queryService } = require("../services");

const createQuery = catchAsync(async (req, res) => {
  const query = await queryService.createQuery(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: query });
});

const getAllQuery = catchAsync(async (req, res) => {
  const project = await queryService.getAllQuery();
  res.status(httpStatus.OK).json({ success: true, data: project });
});

const getQueryById = catchAsync(async (req, res) => {
  const project = await queryService.getQueryById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: project });
});

const updateQueryById = catchAsync(async (req, res) => {
  const result = await queryService.updateQueryById(req.params.id, req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const deleteQueryById = catchAsync(async (req, res) => {
  const result = await queryService.deleteQueryById(req.params.id);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

const replyQuery = catchAsync(async (req, res) => {
  const result = await queryService.replyQuery(req);
  res.status(httpStatus.CREATED).json({ success: true, data: result });
});

module.exports = {
  createQuery,
  getAllQuery,
  getQueryById,
  deleteQueryById,
  updateQueryById,
  replyQuery,
};
