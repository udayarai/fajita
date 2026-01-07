const uploadImage = require("../services/cloudinary");
const fs = require("fs");

const uploadSingleImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No image uploaded" });
  const result = await uploadImage(req.file.path);

  if (!result)
    return res
      .status(500)
      .json({ message: "Image upload failed, something went wrong" });

  fs.unlink(req.file.path, (err) => {
    if (err) {
      console.error(`Error removing file: ${err}`);
      return;
    }
  });

  return res.status(200).json({ imageUrl: result.secure_url });
};

const CloudinaryController = {
  uploadSingleImage,
};

module.exports = CloudinaryController;
