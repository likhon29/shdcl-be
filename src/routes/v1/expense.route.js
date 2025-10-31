const express = require('express');
const router = express.Router();

const {expenseController} = require('../../controllers');


router.post("/", expenseController.addExpense);
router.get("/", expenseController.getAllExpense);
router.get("/:id", expenseController.getExpenseById);
router.patch("/:id", expenseController.updateExpenseById);
router.delete("/:id", expenseController.deleteExpenseById);
router.get("/employee-search/:name", expenseController.findByEmployee);
router.get("/project-search/:name", expenseController.findByProject);
router.get("/date-search/:date", expenseController.findByDate);

module.exports = router;