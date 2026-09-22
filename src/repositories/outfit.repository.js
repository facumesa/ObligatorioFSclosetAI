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
    });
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

const getOutfitsPaginated = async(userId, page = 1, limit = 5) => {
    const skip = (page -1) * limit;

    const [outfits, total] = await Promise.all([
        Outfit.find({userId}).skip(skip).limit(limit),
        Outfit.countDocuments({userId})
    ])

    return {
      data: outfits,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
}

module.exports = {
    getOutfits,
    findOutfit,
    createOutfit,
    deleteOutfit,
    updateOutfit,
    getOutfitsPaginated
};