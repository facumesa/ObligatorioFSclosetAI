const mongoose = require("mongoose");

const prendasSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    nombre: { type: String, required: true },
    tipo: { type: String, required: true },
    color: { type: String, required: true },
    temporada: { type: String, required: true },
    imagen: { type: String, required: false, default: null },
    imagenPublicId: { type: String,default: null },
    marca: { type: String },
    descripcion: { type: String }
},
{
    timestamps: true
});

module.exports = prendasSchema;