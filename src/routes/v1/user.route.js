const express = require("express");
const { userController } = require("../../controllers");
const router = express.Router();

router.post("/login", userController.login);
router.get("/:id", userController.findUserById);
router.delete("/:id", userController.deleteUserById);
router.get("/", userController.findAllUser);

module.exports = router;