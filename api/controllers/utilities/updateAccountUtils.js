const { getOrCreatePostcode } = require("../../services/postcode");

//checking if they've tried to send an empty string
const hasEmptyValues = (updates) =>
  Object.values(updates).some((update) => update.trim() === "");

//checking if they want to update their password
const isUpdatingPassword = (updates) =>
  Object.keys(updates).includes("password");

const getPostcode = async (postcodeString) => {
  const postcode = postcodeString.trim().toUpperCase();
  const postcodeData = await getOrCreatePostcode(postcode);

  if (!postcodeData) {
    return false //invalid postcode
  }
  
  return {
    address: { postcode: postcodeData.postcode },
    location: postcodeData.location
  }
};

const getChanges = async (updates, restaurantId, db) => {
  const changes = {};
  const currentDetails = await db.findById(restaurantId);

  if (updates.labels) {
    updates.labels = updates.labels.split(",");
  }


  Object.keys(updates).forEach((item) => {
    if (item === "postcode") {
      if (currentDetails.address.postcode !== updates.postcode) {
        changes.address = {
          postcode: updates.postcode
        };
      }
    } else {
      if (
        currentDetails[item] &&
        String(updates[item]) !== String(currentDetails[item])
      ) {
        changes[item] = updates[item];
      }
    }
  });

  if (Object.keys(changes).length === 0) {
    return false;
  }

  return changes;
};

module.exports = {
  hasEmptyValues,
  isUpdatingPassword,
  getPostcode,
  getChanges
};