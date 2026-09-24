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

const { cambiarPlanController } = require("../controllers/user.controller")

const payloadMiddleware = require("../middlewares/payload.middleware")
const adminMiddleware = require("../middlewares/admin.middleware")
const prendaValidation = require("./validations/prenda.validation")
const categoriaValidation = require("./validations/categoria.validation")
const outfitValidation = require("./validations/outfit.validation")

router.get("/prendas", getPrendasController);
router.get("/prendas/:id", getPrendaController);
router.post("/prendas", payloadMiddleware(prendaValidation) ,postPrendaController);
router.delete("/prendas/:id", deletePrendaController);
router.put("/prendas/:id", putPrendaController);

router.get("/categorias", adminMiddleware, getCategoriasController);
router.get("/categorias/:id", adminMiddleware, getCategoriaController);
router.post("/categorias", adminMiddleware, payloadMiddleware(categoriaValidation), postCategoriaController)
router.delete("/categorias/:id", adminMiddleware,  deleteCategoriaController)
router.put("/categorias/:id", adminMiddleware, putCategoriaController)

router.get("/outfits", getOutfitsController);
router.get("/outfits/:id", getOutfitController);
router.post("/outfits",payloadMiddleware(outfitValidation),postOutfitController);
router.delete("/outfits/:id",deleteOutfitController);
router.put("/outfits/:id", putOutfitController);

router.put("/users/cambioPlan", cambiarPlanController);

module.exports = router;