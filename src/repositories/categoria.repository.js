const Categoria = require("../models/categoria.model");

const findCategoriaByName = async (nombre) => {
    return await Categoria.findOne({nombre:nombre})
}

const getCategorias = async () => {
    return await Categoria.find();
};

const findCategoria = async (id) => {
    return await Categoria.findOne({
        _id: id
    });
};

const createCategoria = async (nombre, descripcion) => {
    const newCategoria = new Categoria({
        nombre,
        descripcion
    });

    await newCategoria.save();
    return newCategoria;
};

const deleteCategoria = async (id) => {
    return await Categoria.deleteOne({ _id: id });
};

const updateCategoria = async (id, body) => {
    const categoria = await Categoria.findOne({
        _id: id
    });

    if (categoria) {
        Object.entries(body).forEach(([key, value]) => {
            categoria[key] = value;
        });

        await categoria.save();
    }

    return categoria;
};

module.exports = {
    getCategorias,
    findCategoria,
    createCategoria,
    deleteCategoria,
    updateCategoria,
    findCategoriaByName
};