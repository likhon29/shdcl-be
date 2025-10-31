const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { dashboardService } = require("../services");

const findMonthStat = catchAsync(async (req, res) => {
  const result = await dashboardService.findMonthStat(
    req?.query?.month,
    req?.query?.year
  );
  res.status(httpStatus.OK).json({ success: true, data: result });
});

module.exports = {
  findMonthStat,
};
