const express = require('express');
const router = express.Router();

const {branchController} = require('../../controllers');


router.post("/", branchController.addBranch);
router.get("/", branchController.getAllBranch);
router.get("/:id", branchController.getBranchById);
router.patch("/:id", branchController.updateBranchById);
router.delete("/:id", branchController.deleteBranchById);

module.exports = router;