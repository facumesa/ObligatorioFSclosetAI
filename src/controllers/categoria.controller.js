const {
    getCategorias,
    findCategoria,
    createCategoria,
    deleteCategoria,
    updateCategoria
} = require("../repositories/categoria.repository");

const getCategoriasController = async (req, res) => {
    const categorias = await getCategorias();

    res.status(200).json(categorias);
};

const getCategoriaController = async (req, res) => {
    const categoriaId = req.params.id;

    const categoria = await findCategoria(categoriaId);

    if (categoria) {
        res.status(200).json(categoria);
        return;
    }

    res.status(404).json({
        message: `No se ha encontrado la categoria con id: ${categoriaId}`
    });
};

const postCategoriaController = async (req, res) => {
    const { body } = req;

    await createCategoria(body.nombre, body.descripcion);

    res.status(201).json({
        message: "Categoria creada correctamente"
    });
};

const deleteCategoriaController = async (req, res) => {
    const categoriaId = req.params.id;

    const eliminada = await deleteCategoria(categoriaId);

    if (eliminada.deletedCount === 0) {
        return res.status(404).json({
            message: `No se ha encontrado la categoria con id: ${categoriaId}`
        });
    }

    res.status(200).json({
        message: "Categoria eliminada correctamente"
    });
};

const putCategoriaController = async (req, res) => {
    const categoriaId = req.params.id;
    const { body } = req;

    const categoria = await updateCategoria(categoriaId, body);

    if (categoria) {
        res.status(200).json(categoria);
        return;
    }

    res.status(404).json({
        message: `No se ha encontrado la categoria con id: ${categoriaId}`
    });
};

module.exports = {
    getCategoriasController,
    getCategoriaController,
    postCategoriaController,
    putCategoriaController,
    deleteCategoriaController
};