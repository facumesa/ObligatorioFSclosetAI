const Joi = require("joi");
const temporadas = require("../../utils/temporadas");


const outfitValidation = Joi.object({
    nombre: Joi.string().min(3).max(20).required(),
    descripcion: Joi.string().max(100).optional(),
    temporada: Joi.string().valid(...temporadas).required(),
    categoriaId: Joi.number().integer().positive().required(),
    prendas: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
    favorito: Joi.boolean().required()
});

module.exports = outfitValidation;