const express = require('express');
const { dashboardController } = require('../../controllers');
const router = express.Router();

router.get("/month-stat", dashboardController.findMonthStat);

module.exports = router;