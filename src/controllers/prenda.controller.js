const {
  getPrendas,
  createPrenda,
  findPrenda,
  deletePrenda,
  updatePrenda,
} = require("../repositories/prenda.repository");

const cloudinary = require("../config/cloudinary.config");
const { uploadBufferToCloudinary } = require("../utils/cloudinary.util");

const getPrendasController = async (req, res) => {
  const { id } = req.user;
  const prendas = await getPrendas(id);

  res.status(200).json(prendas);
};

const getPrendaController = async (req, res) => {
  const prendaId = req.params.id;
  const { id: userId } = req.user;

  const prenda = await findPrenda(prendaId, userId);

  if (prenda) {
    res.status(200).json(prenda);
    return;
  }

  res.status(404).json({
    message: `No se ha encontrado la prenda con el id: ${prendaId}`,
  });
};

const postPrendaController = async (req, res) => {
  const { body, user } = req;

  if (!req.file) {
    return res.status(400).json({
      message: "Debe subir una imagen",
    });
  }

  const result = await uploadBufferToCloudinary(cloudinary, req.file.buffer, {
    resource_type: "auto",
    folder: "prendas",
  });

  const nuevaPrenda = await createPrenda(
    body.nombre,
    body.tipo,
    body.color,
    body.temporada,
    result.secure_url,
    body.marca,
    body.descripcion,
    user.id,
  );

  res.status(201).json({
    message: "Prenda creada correctamente",
    prenda: nuevaPrenda
  });
};

const deletePrendaController = async (req, res) => {
  const prendaId = req.params.id;
  const { id: userId } = req.user;

  const eliminada = await deletePrenda(prendaId, userId);

  if (eliminada.deletedCount === 0) {
    return res.status(404).json({
      message: `No se ha encontrado la prenda con id: ${prendaId}`,
    });
  }

  res.status(200).json({
    message: "Prenda eliminada correctamente",
  });
};

const putPrendaController = async (req, res) => {
  const prendaId = req.params.id;
  const { id: userId } = req.user;
  const { body } = req;

  const prenda = await updatePrenda(prendaId, body, userId);

  if (prenda) {
    res.status(200).json(prenda);
    return;
  }

  res.status(404).json({
    message: `No se ha encontrado la prenda con id: ${prendaId}`,
  });
};

module.exports = {
  getPrendasController,
  getPrendaController,
  postPrendaController,
  putPrendaController,
  deletePrendaController,
};
