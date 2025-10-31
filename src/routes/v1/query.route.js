const express = require("express");
const { queryController } = require("../../controllers");
const router = express.Router();

router.post("/reply", queryController.replyQuery);
router.post("/", queryController.createQuery);
router.get("/", queryController.getAllQuery);
router.get("/:id", queryController.getQueryById);
router.patch("/:id", queryController.updateQueryById);
router.delete("/:id", queryController.deleteQueryById);

module.exports = router;
