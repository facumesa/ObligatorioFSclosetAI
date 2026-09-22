const {
    getOutfits,
    findOutfit,
    createOutfit,
    deleteOutfit,
    updateOutfit,
    getOutfitsPaginated
} = require("../models/outfit.model");

const { findPrenda } = require("../models/prendas.model");

const { findCategoria } = require("../models/categoria.model");

const getOutfitsController = (req, res) => {
    const { id } = req.user;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const outfits = getOutfitsPaginated(id, page, limit)
    res.status(200).json(outfits);
};


const getOutfitController = (req, res) => {
    const outfitId = req.params.id;
    const { id: userId } = req.user;

    const outfit = findOutfit(outfitId, userId);

    if (!outfit) {
        return res.status(404).json({
            message: `No se ha encontrado el outfit con id: ${outfitId}`
        });
    }

    res.status(200).json(outfit);
};

const postOutfitController = (req, res) => {
    const { id: userId } = req.user;

    const {
        nombre,
        descripcion,
        temporada,
        categoriaId,
        prendas,
        favorito
    } = req.body;

    const categoria = findCategoria(categoriaId);

    if (!categoria) {
        return res.status(400).json({
            message: "La categoría seleccionada no existe"
        });
    }

    const prendasValidas = prendas.every(
        (prendaId) => findPrenda(prendaId, userId)
    );

    if (!prendasValidas) {
        return res.status(400).json({
            message: "Una o más prendas no existen o no pertenecen al usuario"
        });
    }

    const nuevoOutfit = createOutfit(
        nombre,
        descripcion,
        temporada,
        categoriaId,
        prendas,
        favorito,
        userId
    );

    res.status(201).json(nuevoOutfit);
};

const deleteOutfitController = (req, res) => {
    const outfitId = req.params.id;
    const { id: userId } = req.user;
    const eliminada = deleteOutfit(outfitId, userId);
    if (!eliminada) {
        return res.status(404).json({
            message: `No se ha encontrado el outfit con id: ${outfitId}`
        });
    }

    res.status(200).json({
        message: "Outfit eliminado correctamente"
    });
};

const putOutfitController = (req, res) => {
    const outfitId = req.params.id;
    const { id: userId } = req.user;
    const { body } = req;

    let outfit = findOutfit(outfitId, userId);

    if (!outfit) {
        return res.status(404).json({
            message: `No se ha encontrado el outfit con id: ${outfitId}`
        });
    }

    const categoria = findCategoria(body.categoriaId);

    if (!categoria) {
        return res.status(400).json({
            message: "La categoría seleccionada no existe"
        });
    }

    const prendasValidas = body.prendas.every(
        (prendaId) => findPrenda(prendaId, userId)
    );

    if (!prendasValidas) {
        return res.status(400).json({
            message: "Una o más prendas no existen o no pertenecen al usuario"
        });
    }

    outfit = updateOutfit(outfitId, body, userId);

    res.status(200).json(outfit);
};

module.exports = {
    getOutfitsController,
    getOutfitController,
    postOutfitController,
    putOutfitController,
    deleteOutfitController
};