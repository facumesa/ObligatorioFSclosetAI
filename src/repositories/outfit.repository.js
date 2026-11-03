const Outfit = require("../models/outfit.model");

const getOutfits = async (userId) => {
    return await Outfit.find({
        userId: userId
    });
};

const findOutfit = async (id, userId) => {
    return await Outfit.findOne({
        _id: id,
        userId: userId
    })
    .populate("categoriaId", "nombre")
    .populate("prendas", "nombre tipo color imagen");
};

const createOutfit = async (
    nombre,
    descripcion,
    temporada,
    categoriaId,
    prendas,
    favorito,
    userId
) => {
    const newOutfit = new Outfit({
        nombre,
        descripcion: descripcion || null,
        temporada,
        categoriaId,
        prendas,
        favorito,
        userId
    });

    await newOutfit.save();
    return newOutfit;
};

const deleteOutfit = async (id, userId) => {
    return await Outfit.deleteOne({
        _id: id,
        userId: userId
    });
};

const updateOutfit = async (id, body, userId) => {
    const outfit = await Outfit.findOne({
        _id: id,
        userId: userId
    });

    if (outfit) {
        Object.entries(body).forEach(([key, value]) => {
            outfit[key] = value;
        });

        await outfit.save();
    }

    return outfit;
};

const getOutfitsPaginated = async (userId, page = 1, limit = 5, temporada, favorito, categoriaId) => {
    const skip = (page - 1) * limit;

    const filtros = {
        userId: userId
    }

    if (temporada) {
        filtros.temporada = temporada
    }
    if (favorito) {
        filtros.favorito = favorito
    }
    if (categoriaId) {
        filtros.categoriaId = categoriaId
    }


    const [outfits, total] = await Promise.all([
        Outfit.find(filtros)
            .populate("categoriaId", "nombre")
            .populate("prendas", "nombre tipo color imagen")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit),

        Outfit.countDocuments(filtros)
    ]);

    return {
        data: outfits,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
    }
}

const getOutfitsConCategoria = async (categoriaId) => {
    return await Outfit.find({ categoriaId: categoriaId });
}

module.exports = {
    getOutfits,
    findOutfit,
    createOutfit,
    deleteOutfit,
    updateOutfit,
    getOutfitsPaginated,
    getOutfitsConCategoria
};