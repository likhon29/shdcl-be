const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../../.env") });

module.exports = {
  env: process.env.NODE_ENV,
  port: process.env.PORT || 5001,

  mongoose: {
    url: process.env.MONGODB_URL,
    options: {},
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    accessExpirationMinutes: process.env.JWT_ACCESS_EXPIRATION_MINUTES,
  },
  OTP_EXPIRATION_HOURS: process.env.OTP_EXPIRATION_HOURS,
  // FCM_SERVER_KEY: {
  //   SERVER_KEY: process.env.SERVER_KEY,
  // },
};
