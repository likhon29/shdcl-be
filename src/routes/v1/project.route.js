const express = require('express');
const router = express.Router();

const {projectController} = require('../../controllers');


router.post("/", projectController.addProject);
router.get("/", projectController.getAllProject);
router.get("/:id", projectController.getProjectById);
router.patch("/:id", projectController.updateProjectById);
router.delete("/:id", projectController.deleteProjectById);

module.exports = router;