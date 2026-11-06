const Prenda = require("../models/prenda.model");

const getPrendas = async (userId) => {
  return await Prenda.find({
    userId: userId,
  });
};

const findPrenda = async (id, userId) => {
  return await Prenda.findOne({
    _id: id,
    userId: userId,
  });
};

const createPrenda = async (
  nombre,
  tipo,
  color,
  temporada,
  imagen,
  marca,
  descripcion,
  userId,
  imagenPublicId,
) => {
  const newPrenda = new Prenda({
    nombre,
    tipo,
    color,
    temporada,
    imagen,
    imagenPublicId,
    marca: marca || null,
    descripcion: descripcion || null,
    userId,
  });

  await newPrenda.save();
  return newPrenda;
};

const deletePrenda = async (id, userId) => {
  return await Prenda.deleteOne({
    _id: id,
    userId: userId,
  });
};

const updatePrenda = async (id, body, userId) => {
  const prenda = await Prenda.findOne({
    _id: id,
    userId: userId,
  });

  if (!prenda) return null;

  const camposPermitidos = [
    "nombre",
    "tipo",
    "color",
    "temporada",
    "marca",
    "descripcion",
    "imagen",
    "imagenPublicId",
  ];

  camposPermitidos.forEach((campo) => {
    if (body[campo] !== undefined) {
      prenda[campo] = body[campo];
    }
  });

  await prenda.save();

  return prenda;
};

module.exports = {
  getPrendas,
  findPrenda,
  createPrenda,
  deletePrenda,
  updatePrenda,
};
