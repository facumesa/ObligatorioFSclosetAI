const outfits = [
    {
        id: 1,
        nombre: "Look para facultad",
        descripcion: "Cómodo y abrigado para días fríos",
        temporada: "Invierno",
        categoriaId: 1,
        prendas: [2, 3],
        favorito: false,
        userId: 1
    },
    {
        id: 2,
        nombre: "Look de verano",
        descripcion: "Outfit fresco para días de calor",
        temporada: "Verano",
        categoriaId: 1,
        prendas: [1],
        favorito: true,
        userId: 1
    },
    {
        id: 3,
        nombre: "Look para fiesta",
        descripcion: null,
        temporada: "Verano",
        categoriaId: 4,
        prendas: [4],
        favorito: true,
        userId: 2
    }
];

const getOutfits = (userId) => outfits.filter(o => (o.userId == userId));

const findOutfit = (id, userId) =>
    outfits.find((o) => o.id == id && o.userId == userId);

const createOutfit = (nombre, descripcion, temporada, categoriaId, prendas, favorito, userId) => {
    const lastOutfit = outfits[outfits.length - 1];
    const newOutfit = {
        nombre,
        descripcion: descripcion || null,
        temporada,
        categoriaId,
        prendas,
        favorito,
        userId
    };

    if (lastOutfit) {
        newOutfit.id = lastOutfit.id + 1;
    } else {
        newOutfit.id = 1;
    }

    outfits.push(newOutfit);
    return newOutfit;
}

const deleteOutfit = (id, userId) => {
    const indexToBeDeleted = outfits.findIndex(
        (outfit) => outfit.id == id && outfit.userId == userId
    );

    if (indexToBeDeleted === -1) {
        return false;
    }

    outfits.splice(indexToBeDeleted, 1);

    return true;
};


const updateOutfit = (id, body, userId) => {
    const index = outfits.findIndex(
        (outfit) => outfit.id == id && outfit.userId == userId
    );

    if (index === -1) {
        return undefined;
    }

    outfits[index] = {
        ...outfits[index],
        ...body
    };

    return outfits[index];
};


module.exports = {
    getOutfits,
    findOutfit,
    createOutfit,
    deleteOutfit,
    updateOutfit
};