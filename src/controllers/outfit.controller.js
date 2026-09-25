const {
  getOutfits,
  findOutfit,
  createOutfit,
  deleteOutfit,
  updateOutfit,
  getOutfitsPaginated,
} = require("../repositories/outfit.repository");

const { findPrenda } = require("../repositories/prenda.repository");
const {
  findCategoria,
  findCategoriaByName,
} = require("../repositories/categoria.repository");
const { findUser } = require("../repositories/user.repository");

const getOutfitsController = async (req, res) => {
  const { id: userId } = req.user;
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 5;
  const temporada = req.query.temporada;
  const favorito = req.query.favorito;
  let categoria = req.query.categoria;

  if (page <= 0) {
    return res.status(400).json({ message: "La página no debe ser menor a 1" });
  }

  if (limit <= 0) {
    return res.status(400).json({ message: "El límite no debe ser menor a 1" });
  }

  if (Number.isNaN(page)) {
    return res.status(400).json({ message: "La página debe ser un número" });
  }

  if (Number.isNaN(limit)) {
    return res.status(400).json({ message: "El límite debe ser un número" });
  }

  try {
    if (categoria) {
      const cat = await findCategoriaByName(categoria);
      if (!cat) {
        return res
          .status(400)
          .json({ message: "La categoría indicada no existe" });
      }
      categoria = cat._id;
    }
    const outfits = await getOutfitsPaginated(
      userId,
      page,
      limit,
      temporada,
      favorito,
      categoria,
    );
    res.status(200).json(outfits);
  } catch (error) {
    res.status(500).json({ message: "Ha ocurrido un error: ", error });
  }
};

const getOutfitController = async (req, res) => {
  const outfitId = req.params.id;
  const { id: userId } = req.user;

  const outfit = await findOutfit(outfitId, userId);

  if (outfit) {
    res.status(200).json(outfit);
    return;
  }

  res.status(404).json({
    message: `No se ha encontrado el outfit con id: ${outfitId}`,
  });
};

const postOutfitController = async (req, res) => {
  const { body } = req;
  const { id: userId } = req.user;

  try {
    const user = await findUser(userId);
    const outfits = await getOutfits(userId);

    if (!user) {
      res.status(400).json({ message: "Usuario no existente" });
      return;
    }

    if (user.plan === "Plus" && outfits.length >= 4) {
      res.status(400).json({
        message:
          "No puede crear mas outfits, pásate a premium para cargar outfits ilimitados",
      });
      return;
    }

    const categoria = await findCategoria(body.categoriaId);

    if (!categoria) {
      return res.status(400).json({
        message: "La categoria indicada no existe",
      });
    }

    const prendasValidas = await Promise.all(
      body.prendas.map((prendaId) => findPrenda(prendaId, userId)),
    );

    if (prendasValidas.some((prenda) => !prenda)) {
      return res.status(400).json({
        message: "Una o más prendas no existen o no pertenecen al usuario",
      });
    }

    await createOutfit(
      body.nombre,
      body.descripcion,
      body.temporada,
      body.categoriaId,
      body.prendas,
      body.favorito,
      userId,
    );

    res.status(201).json({
      message: "Outfit creado correctamente",
    });
  } catch (error) {
    res.status(500).json({ message: "Ocurrió un error al crear el outfit" });
  }
};

const deleteOutfitController = async (req, res) => {
  const outfitId = req.params.id;
  const { id: userId } = req.user;

  const eliminado = await deleteOutfit(outfitId, userId);

  if (eliminado.deletedCount === 0) {
    return res.status(404).json({
      message: `No se ha encontrado el outfit con id: ${outfitId}`,
    });
  }

  res.status(200).json({
    message: "Outfit eliminado correctamente",
  });
};

const putOutfitController = async (req, res) => {
  const outfitId = req.params.id;
  const { id: userId } = req.user;
  const { body } = req;

  if (body.categoriaId !== undefined) {
    const categoria = await findCategoria(body.categoriaId);

    if (!categoria) {
      return res.status(400).json({
        message: "La categoria indicada no existe",
      });
    }
  }

  if (body.prendas !== undefined) {
    const prendasValidas = await Promise.all(
      body.prendas.map((prendaId) => findPrenda(prendaId, userId)),
    );

    if (prendasValidas.some((prenda) => !prenda)) {
      return res.status(400).json({
        message: "Una o más prendas no existen o no pertenecen al usuario",
      });
    }
  }

  const outfit = await updateOutfit(outfitId, body, userId);

  if (outfit) {
    res.status(200).json(outfit);
    return;
  }

  res.status(404).json({
    message: `No se ha encontrado el outfit con id: ${outfitId}`,
  });
};

module.exports = {
  getOutfitsController,
  getOutfitController,
  postOutfitController,
  putOutfitController,
  deleteOutfitController,
};
