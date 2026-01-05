async function getPostcode(postcode) {
  res = fetch(`https://api.postcodes.io/postcodes/${postcode}`);
  data = res.json();

  if (!data.result) return null;

  return {
    postcode: data.result.postcode,
    lat: data.result.latitude,
    lng: data.result.longitude,
  };
}

const PostcodeService = {
  getPostcode,
};

module.exports = PostcodeService;
