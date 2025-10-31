const express = require("express");
const { mailController } = require("../../controllers");
const router = express.Router();

router.post("/test", mailController.sendTestMail);

module.exports = router;
