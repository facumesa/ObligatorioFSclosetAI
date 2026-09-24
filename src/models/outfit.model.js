const mongoose = require("mongoose");

const outfitSchema = require("./schemas/outfit.schema");

const Outfit = mongoose.model("Outfit", outfitSchema);

module.exports = Outfit;
