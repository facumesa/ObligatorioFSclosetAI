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

  let imagen = null;
  let imagenPublicId = null;

  if (req.file) {
    const result = await uploadBufferToCloudinary(cloudinary, req.file.buffer, {
      resource_type: "auto",
      folder: "prendas",
    });

    imagen = result.secure_url;
    imagenPublicId = result.public_id;
  }

  const nuevaPrenda = await createPrenda(
    body.nombre,
    body.tipo,
    body.color,
    body.temporada,
    imagen,
    body.marca,
    body.descripcion,
    user.id,
    imagenPublicId,
  );

  res.status(201).json({
    message: "Prenda creada correctamente",
    prenda: nuevaPrenda,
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

  // Buscamos la prenda actual
  const prendaActual = await findPrenda(prendaId, userId);

  if (!prendaActual) {
    return res.status(404).json({
      message: "No se encontró la prenda",
    });
  }

  // Guardamos el identificador de la imagen anterior
  const imagenAnteriorId = prendaActual.imagenPublicId;

  // Campos que el usuario puede editar
  const camposPermitidos = [
    "nombre",
    "tipo",
    "color",
    "temporada",
    "marca",
    "descripcion",
  ];

  const datosActualizar = {};

  camposPermitidos.forEach((campo) => {
    if (req.body[campo] !== undefined) {
      datosActualizar[campo] = req.body[campo];
    }
  });

  let nuevaImagenId = null;
  let cambiarImagen = false;

  try {
    if (req.file) {
      const resultado = await uploadBufferToCloudinary(
        cloudinary,
        req.file.buffer,
        {
          resource_type: "image",
          folder: "prendas",
        },
      );

      datosActualizar.imagen = resultado.secure_url;
      datosActualizar.imagenPublicId = resultado.public_id;

      nuevaImagenId = resultado.public_id;
      cambiarImagen = true;
    }

    else if (req.body.eliminarImagen === "true") {
      datosActualizar.imagen = null;
      datosActualizar.imagenPublicId = null;

      cambiarImagen = true;
    }

    const prendaActualizada = await updatePrenda(
      prendaId,
      datosActualizar,
      userId,
    );
    if (!prendaActualizada) {
      if (nuevaImagenId) {
        await cloudinary.uploader.destroy(nuevaImagenId);
      }

      return res.status(404).json({
        message: "No se encontró la prenda",
      });
    }
    if (cambiarImagen && imagenAnteriorId) {
      try {
        await cloudinary.uploader.destroy(imagenAnteriorId);
      } catch (error) {
        console.error("No se pudo eliminar la imagen anterior:", error);
      }
    }

    return res.status(200).json(prendaActualizada);
  } catch (error) {
    if (nuevaImagenId) {
      try {
        await cloudinary.uploader.destroy(nuevaImagenId);
      } catch (cleanupError) {
        console.error("No se pudo limpiar la imagen nueva:", cleanupError);
      }
    }

    console.error("Error al editar prenda:", error);

    return res.status(500).json({
      message: "No se pudo actualizar la prenda",
    });
  }
};

module.exports = {
  getPrendasController,
  getPrendaController,
  postPrendaController,
  putPrendaController,
  deletePrendaController,
};
