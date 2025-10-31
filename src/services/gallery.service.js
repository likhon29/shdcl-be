const Gallery = require("../models/gallery.model");

const getAllPhoto = async () => {
  const gallery = await Gallery.find().sort({ updatedAt: -1 });
  return gallery;
};
const getSinglePhoto = async (id) => {
  const gallery = await Gallery.findById({ _id: id });
  return gallery;
};
const addPhoto = async (photo) => {
  const gallery = await Gallery(photo);
  await gallery.save();
  return gallery;
};

const updateGallery = async (id, galleryData) => {
  console.log(id, galleryData);
  const result = await Gallery.findByIdAndUpdate(id, galleryData, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deletePhotoById = async (id) => {
  const result = await Gallery.deleteOne({ _id: id });
  return result;
};

module.exports = {
  getAllPhoto,
  addPhoto,
  updateGallery,
  deletePhotoById,
  getSinglePhoto,
};
