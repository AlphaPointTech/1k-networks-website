const dotEnvResult = require("dotenv").config();

if (dotEnvResult.error) {
  throw dotEnvResult.error;
}

module.exports = {
  publicRuntimeConfig: {
    NODE_ENV: process.env.NODE_ENV,
    BASE_URL: process.env.BASE_URL,
    MAPBOX_TOKEN: process.env.MAPBOX_TOKEN,
    GA_TRACKING_ID: process.env.GA_TRACKING_ID,
  },
};
