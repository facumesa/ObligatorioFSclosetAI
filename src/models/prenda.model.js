const mongoose = require("mongoose");
const prendasSchema = require("./schemas/prendas.schema");

const Prenda = mongoose.model("Prenda", prendasSchema);

module.exports = Prenda;
