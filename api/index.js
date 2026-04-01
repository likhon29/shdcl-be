const mongoose = require("mongoose");
const app = require("../src/app");
const config = require("../src/config/config");

let isConnected = false;

const connectToDatabase = async () => {
  if (isConnected) {
    return;
  }

  await mongoose.connect(config.mongoose.url, config.mongoose.options);
  isConnected = true;
};

module.exports = async (req, res) => {
  try {
    await connectToDatabase();
    return app(req, res);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
};
