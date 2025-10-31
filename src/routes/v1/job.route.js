const express = require("express");
const router = express.Router();



const {jobController} = require('../../controllers');


router.post("/", jobController.addJob);
router.get("/", jobController.getAllJob);
router.get("/:id", jobController.getJobById);
router.patch("/:id", jobController.updateJobById);
router.delete("/:id", jobController.deleteJobById);

module.exports = router;
