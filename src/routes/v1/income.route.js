const express = require('express');
const router = express.Router();

const {incomeController} = require('../../controllers');


router.post("/", incomeController.addIncome);
router.get("/", incomeController.getAllIncome);
router.get("/:id", incomeController.getIncomeById);
router.patch("/:id", incomeController.updateIncomeById);
router.delete("/:id", incomeController.deleteIncomeById);
router.get("/employee-search/:name", incomeController.findByEmployee);
router.get("/project-search/:name", incomeController.findByProject);
router.get("/date-search/:date", incomeController.findByDate);

module.exports = router;