const mongoose = require("mongoose");

const outfitSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    nombre: { type: String, required: true },
    descripcion: { type: String },
    temporada: { type: String, required: true },
    categoriaId: { type: mongoose.Schema.Types.ObjectId, ref: "Categoria", required: true },
    prendas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Prenda", required: true }],
    favorito: { type: Boolean, default: false }
},
{
    timestamps: true
});

module.exports = outfitSchema;