const Joi = require("joi");

const categoriaSchema = Joi.object({
    nombre: Joi.string().min(3).max(20).required(),
    descripcion: Joi.string().min(3).max(50).optional()
});

module.exports = categoriaSchema;