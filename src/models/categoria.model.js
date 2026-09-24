const mongoose = require("mongoose");

const categoriaSchema = require("./schemas/categoria.schema");

const Categoria = mongoose.model("Categoria", categoriaSchema);

module.exports = Categoria;
