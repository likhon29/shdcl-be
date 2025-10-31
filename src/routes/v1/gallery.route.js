const express = require("express");
const router = express.Router();

const { galleryController } = require("../../controllers");

router.post("/", galleryController.addPhoto);

router.get("/", galleryController.getAllPhoto);
router.get("/:id", galleryController.getSinglePhoto);

router.patch("/:id", galleryController.updateGallery);
router.delete("/:id", galleryController.deletePhotoById);

module.exports = router;
