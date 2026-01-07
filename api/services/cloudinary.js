const cloudinary = require("cloudinary").v2;
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (imagePath) => {
  const options = {
    use_filename: true,
    unique_filename: false,
    overwrite: true,
    folder: "fajita-app"
  };

  try {
    const result = await cloudinary.uploader.upload(imagePath, options);
    return result;
  } catch (err) {
    console.log(err);
  }
};


module.exports = uploadImage;
