const Joi = require("joi");
const tiposPrenda = require("../../utils/tiposPrenda");
const temporadas = require("../../utils/temporadas");


const prendaValidation = Joi.object({
    nombre: Joi.string().min(3).max(20).required(),
    tipo: Joi.string().valid(...tiposPrenda).required(),
    color: Joi.string().min(3).max(10).required(),
    temporada: Joi.string().valid(...temporadas).required(),
    imagen: Joi.string().required(),
    marca: Joi.string().optional(),
    descripcion: Joi.string().optional()

});

module.exports = prendaValidation;
