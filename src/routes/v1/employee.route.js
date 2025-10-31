const express = require('express');
const router = express.Router();

const {employeeController} = require('../../controllers');


router.post("/", employeeController.addEmployee);
router.get("/", employeeController.getAllEmployee);
router.post("/my-history", employeeController.findMyHistory);
router.get("/:id", employeeController.getEmployeeById);
router.patch("/:id", employeeController.updateEmployeeById);
router.delete("/:id", employeeController.deleteEmployeeById);
router.get("/employee-search/:name", employeeController.findByEmployee);
router.post("/create-user", employeeController.createUser);

module.exports = router;