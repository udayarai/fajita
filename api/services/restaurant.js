const {Restaurant} = require("../models/restaurant");

async function getRestaurantsInProximity({ origin, maxDistance = 17000 }) {
  return Restaurant.aggregate( [
    {
      $geoNear: {
        near: origin,
        distanceField: "distance",
        maxDistance,
        spherical: true,
      },
    },
  ]);
}

module.exports = {
  getRestaurantsInProximity,
};
