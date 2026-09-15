const express = require("express");
const router = express.Router();

const {
    getPrendaController,
    getPrendasController,
    postPrendaController,
    deletePrendaController,
    putPrendaController
} = require("../controllers/prenda.controller")
const {
    getCategoriaController,
    getCategoriasController,
    postCategoriaController,
    putCategoriaController,
    deleteCategoriaController
} = require("../controllers/categoria.controller");
const payloadMiddleware = require("../middlewares/payload.middleware");
const prendaSchema = require("../models/schemas/prenda.schema")
const categoriaSchema = require("../models/schemas/categoria.schema")

router.get("/prendas", getPrendasController);
router.get("/prendas/:id", getPrendaController);
router.post("/prendas", payloadMiddleware(prendaSchema) ,postPrendaController);
router.delete("/prendas/:id", deletePrendaController);
router.put("/prendas/:id", putPrendaController);

router.get("/categorias", getCategoriasController);
router.get("/categorias/:id", getCategoriaController);
router.post("/categorias", payloadMiddleware(categoriaSchema), postCategoriaController)
router.delete("/categorias/:id", deleteCategoriaController)
router.put("/categorias/:id", putCategoriaController)

module.exports = router;