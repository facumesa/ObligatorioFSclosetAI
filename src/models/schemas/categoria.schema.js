const mongoose = require("mongoose");

const categoriaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true }
},
{
    timestamps: true
});

module.exports = categoriaSchema;