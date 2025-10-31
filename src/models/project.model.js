const mongoose = require("mongoose");

const projectSchema = mongoose.Schema({
  webVisibility:{
    type:Boolean,
    default: true,
  },
  projectName: {
    type: String,
    required: true,
  },
  projectAddress: {
    type: String,
  },
  projectType: {
    type: String,
    enum: ["Interior", "Construction"],
    default: "Construction",
  },
  projectStatus: {
    type: String,
    enum: ["Ongoing", "Upcoming", "HandOvered"],
  },
  buildingType: {
    type: String,
    enum: ["Residential", "Commercial", "Industrial"],

  },
  unitPerFloor: {
    type: Number,
  },

  numberOfBath: {
    type: Number,
  },
  numberOfBeds: {
    type: Number,
  },
  numberOfDiningRoom:{
    type: Number
  },
  storied: {
    type: String,
  },
  totalUnit: {
    type: Number,
  },
  availableUnit: {
    type: Number,
  },
  price: {
    type: String,
    default: 'Negotiable'
  },
  priceStatus: {
    type: String,
    enum: ["Fixed", "Negotiable"],
  },

  landSize: {
    type: String,
  },
  aptSize: {
    type: String,
  },
  handOverDate: {
    type: Date,
  },

  interiorDesigner: {
    type: String,
  },

  images: [
    {
      type: String,
    },
  ],
  imageUrl:{
    type: String,
    default:''
  },
  clientName:
    {
      type: String,
    },
  clientPhoneNo: {
   type:String,
  },
  description:{
    type: String
  }
},{
  timestamps: true,
});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
