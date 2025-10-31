const express = require('express');
const router = express.Router();

const {applicantController} = require('../../controllers');


router.post("/", applicantController.addApplicant);
router.get("/", applicantController.getAllApplicant);
router.get("/:id", applicantController.getApplicantById);
router.patch("/:id", applicantController.updateApplicantById);
router.delete("/:id", applicantController.deleteApplicantById);

module.exports = router;