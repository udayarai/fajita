const express = require("express");
const router = express.Router();;
const CloudinaryController = require("../controllers/cloudinary");

const upload  = require('../services/upload')

router.post(
  "/image",
  upload.single('image'),
  CloudinaryController.uploadSingleImage
);


module.exports = router;