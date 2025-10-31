const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const express = require("express");
const { galleryService } = require("../services");


const getAllPhoto = catchAsync(async (req, res) => {
  const gallery = await galleryService.getAllPhoto();
  res.status(httpStatus.OK).json({ success: true, data: gallery });
});
const getSinglePhoto = catchAsync(async (req, res) => {
  const gallery = await galleryService.getSinglePhoto(req.params.id);
  res.status(httpStatus.OK).json({ success: true, data: gallery });
});
const addPhoto = catchAsync(async (req, res) => {
  const gallery = await galleryService.addPhoto(req.body);
  res.status(httpStatus.CREATED).json({ success: true, data: gallery });
});

const updateGallery = catchAsync(async (req, res) => {
  const result = await galleryService.updateGallery(req.params.id, req.body);
  res.status(httpStatus.OK).json({ success: true, data: result });
});

const deletePhotoById = catchAsync(async (req, res) => {
  const result = await galleryService.deletePhotoById(req.params.id);
  res.status(httpStatus.OK).json({ success: true, data: result });
});

module.exports = {
  addPhoto,
  updateGallery,
  deletePhotoById,
  getAllPhoto,
  getSinglePhoto
};
