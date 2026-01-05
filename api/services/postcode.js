const Postcode = require("../models/postcode");

function normalizePostcode(postcode) {
  return postcode.replace(/\s+/g, "").toUpperCase();
}

async function fetchPostcodeFromAPI(rawPostcode) {
  const postcode = normalizePostcode(rawPostcode);

  res = await fetch(`https://api.postcodes.io/postcodes/${postcode}`);
  data = await res.json();

  if (!data.result) return null;

  return {
    postcode: data.result.postcode,
    location: {
      type: "Point",
      coordinates: [data.result.longitude, data.result.latitude],
    },
  };
}

async function getOrCreatePostcode(rawPostcode) {
  const postcode = normalizePostcode(rawPostcode);

  let record = await Postcode.findOne({ postcode });
  if (record) return record;

  const geo = await fetchPostcodeFromAPI(postcode);
  if (!geo) return null;

  return await Postcode.create(geo);
}

const PostcodeService = {
  getOrCreatePostcode,
};

module.exports = PostcodeService;
