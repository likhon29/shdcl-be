const mongoose = require("mongoose");
const ObjectId = mongoose.Schema.Types;

const gallerySchema = mongoose.Schema(
  {
    title: {
      type: String,
    },
    imgUrl: {
      type: String,
      required: [true, "Provide a photo"],
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Gallery = mongoose.model("Gallery", gallerySchema);
module.exports = Gallery;
