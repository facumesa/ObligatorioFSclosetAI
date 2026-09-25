const express = require("express");
const uploadsRouter = express.Router();

const { upload } = require("../middlewares/multer.middleware");
const { uploadImage } = require("../controllers/uploads.controller");

uploadsRouter.post("/", upload.single("imagen"), uploadImage);

module.exports = uploadsRouter;