const {
    getCategorias,
    createCategoria,
    findCategoria,
    deleteCategoria,
    updateCategoria
} = require("../models/categoria.model");


const getCategoriasController = (req, res) => {
    const categorias = getCategorias();

    res.status(200).json(categorias);
};


const getCategoriaController = (req, res) => {
    const categoriaId = req.params.id;
    const categoria = findCategoria(categoriaId);

    if (categoria) {
        res.status(200).json(categoria);
        return;
    }

    res.status(404).json({
        message: `No se ha encontrado la categoría con el id: ${categoriaId}`
    });
};


const postCategoriaController = (req, res) => {
    const { nombre, descripcion } = req.body;

    const nuevaCategoria = createCategoria(nombre, descripcion);

    res.status(201).json(nuevaCategoria);
};


const deleteCategoriaController = (req, res) => {
    const categoriaId = req.params.id;

    const eliminada = deleteCategoria(categoriaId);

    if (!eliminada) {
        return res.status(404).json({
            message: `No se ha encontrado la categoría con id: ${categoriaId}`
        });
    }

    res.status(200).json({
        message: "Categoría eliminada correctamente"
    });
};


const putCategoriaController = (req, res) => {
    const categoriaId = req.params.id;
    const { body } = req;

    const categoria = updateCategoria(categoriaId, body);

    if (!categoria) {
        return res.status(404).json({
            message: `No se ha encontrado la categoría con id: ${categoriaId}`
        });
    }

    res.status(200).json(categoria);
};


module.exports = {
    getCategoriasController,
    getCategoriaController,
    postCategoriaController,
    deleteCategoriaController,
    putCategoriaController
};