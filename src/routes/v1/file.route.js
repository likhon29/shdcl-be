require("dotenv").config();
const express = require("express");
const uploadImage = require("../../middlewares/fileUpload");
const router = express.Router();
const aws = require("aws-sdk");
const httpStatus = require("http-status");
const uploadFile = require("../../middlewares/ImageUpload");
const s3 = new aws.S3();
const BUCKET = process.env.BUCKET;
router.post(
  "/upload-file",
  uploadFile.single("file"),
  async function (req, res, next) {
    res.status(httpStatus.OK).json({ success: true, data: req.file.location });
  }
);

router.post(
  "/upload-image",
  uploadImage.single("image"),
  async function (req, res, next) {
    res.status(httpStatus.OK).json({ success: true, data: req.file.location });
  }
);

router.get("/list", async (req, res) => {
  let r = await s3.listObjectsV2({ Bucket: BUCKET }).promise();
  let x = r.Contents.map((item) => item.Key);
  res.send(x);
});

router.get("/download/:filename", async (req, res) => {
  const filename = req.params.filename;
  let x = await s3.getObject({ Bucket: BUCKET, Key: filename }).promise();
  res.send(x.Body);
});

router.delete("/delete/:filename", async (req, res) => {
  const filename = req.params.filename;
  await s3.deleteObject({ Bucket: BUCKET, Key: filename }).promise();
  res.send("File Deleted Successfully");
});

module.exports = router;
