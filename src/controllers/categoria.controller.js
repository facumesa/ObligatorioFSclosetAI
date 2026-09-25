const {
    getCategorias,
    findCategoria,
    createCategoria,
    deleteCategoria,
    updateCategoria,
    findCategoriaByName
} = require("../repositories/categoria.repository");

const { getOutfitsConCategoria } = require("../repositories/outfit.repository")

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

    const cat = await findCategoriaByName(body.nombre)

    if (cat) {
        return res.status(400).json({ message: "Ya existe una categoria con ese nombre"});
    }

    await createCategoria(body.nombre, body.descripcion);

    res.status(201).json({
        message: "Categoria creada correctamente"
    });
};

const deleteCategoriaController = async (req, res) => {
    const categoriaId = req.params.id;

    const outfits = await getOutfitsConCategoria(categoriaId);

    if (outfits.length > 0) {
        const cat = await findCategoria(categoriaId);
        return res.status(409).json({
            message: `No se puede borrar la categoría: '${cat.nombre}' ya que esta siendo usada por otros outfits`
        });
    }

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

    if (body.nombre) {
    const categoriaConMismoNombre = await findCategoriaByName(body.nombre);

    if (
        categoriaConMismoNombre &&
        categoriaConMismoNombre._id.toString() !== categoriaId
    ) {
        return res.status(400).json({
            message: "Ya existe otra categoría con ese nombre"
        });
    }
}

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