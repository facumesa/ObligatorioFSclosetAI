const {
    getPrendas,
    createPrenda,
    findPrenda,
    deletePrenda,
    updatePrenda
} = require("../models/prendas.model");

const getPrendasController = (req, res) => {
    const { id } = req.user;
    res.status(200).json(getPrendas(id));
}

const getPrendaController = (req, res) => {
    const prendaId = req.params.id;
    const { id: userId } = req.user;
    const prenda = findPrenda(prendaId, userId);
    if (prenda) {
        res.status(200).json(prenda);
        return;
    }
    res.status(404).json({
        message: `No se ha encontrado la prenda con el id: ${prendaId}`
    });
}

const postPrendaController = (req, res) => {
    const { body, user } = req;
    createPrenda(body.nombre, body.tipo, body.color, body.temporada, body.imagen, body.marca, body.descripcion, user.id);
    res.status(201).json({
        message: "Prenda creada correctamente"
    });
}

const deletePrendaController = (req, res) => {
    const prendaId = req.params.id;
    const { id: userId } = req.user;
    const eliminada = deletePrenda(prendaId, userId);
    if (!eliminada) {
        return res.status(404).json({
            message: `No se ha encontrado la prenda con id: ${prendaId}`
        });
    }

    res.status(200).json({
        message: "Prenda eliminada correctamente"
    });
};

const putPrendaController = (req, res) => {
    const prendaId = req.params.id;
    const { id: userId } = req.user;
    const { body } = req;
    let prenda = findPrenda(prendaId, userId);
    if (prenda) {
        prenda = updatePrenda(prendaId, body, userId);
        res.status(200).json(prenda);
        return;
    }
    res.status(404).json({
        message: `No se ha encontrado la prenda con id: ${prendaId}`,
    });
};

module.exports = {
    getPrendasController,
    getPrendaController,
    postPrendaController,
    putPrendaController,
    deletePrendaController
};