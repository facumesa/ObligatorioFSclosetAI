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

const {
    getOutfitController,
    getOutfitsController,
    deleteOutfitController,
    postOutfitController,
    putOutfitController
} = require("../controllers/outfit.controller")

const payloadMiddleware = require("../middlewares/payload.middleware");
const prendaSchema = require("../models/schemas/prenda.schema")
const categoriaSchema = require("../models/schemas/categoria.schema")
const outfitSchema = require("../models/schemas/outfit.schema")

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

router.get("/outfits", getOutfitsController);
router.get("/outfits/:id", getOutfitController);
router.post("/outfits",payloadMiddleware(outfitSchema),postOutfitController);
router.delete("/outfits/:id",deleteOutfitController);
router.put("/outfits/:id", putOutfitController);

module.exports = router;