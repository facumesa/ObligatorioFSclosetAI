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

const { generarRecomendacionController } = require("../controllers/recomendacion.controller")

const { obtenerClimaController } = require("../controllers/clima.controller")


const payloadMiddleware = require("../middlewares/payload.middleware")
const adminMiddleware = require("../middlewares/admin.middleware")
const objectIdMiddleware = require("../middlewares/objectId.middleware")
const prendaValidation = require("./validations/prenda.validation")
const categoriaValidation = require("./validations/categoria.validation")
const outfitValidation = require("./validations/outfit.validation");
const { upload } = require("../middlewares/multer.middleware");


router.get("/prendas", getPrendasController);
router.get("/prendas/:id", objectIdMiddleware, getPrendaController);
router.post("/prendas", upload.single("imagen"), payloadMiddleware(prendaValidation) ,postPrendaController);
router.delete("/prendas/:id", objectIdMiddleware, deletePrendaController);
router.put("/prendas/:id", objectIdMiddleware, upload.single("imagen"), putPrendaController);

router.get("/categorias", getCategoriasController);
router.get("/categorias/:id", objectIdMiddleware, adminMiddleware, getCategoriaController);
router.post("/categorias", adminMiddleware, payloadMiddleware(categoriaValidation), postCategoriaController)
router.delete("/categorias/:id", objectIdMiddleware, adminMiddleware,  deleteCategoriaController)
router.put("/categorias/:id", objectIdMiddleware, adminMiddleware, putCategoriaController)

router.get("/outfits", getOutfitsController);
router.get("/outfits/:id", objectIdMiddleware, getOutfitController);
router.post("/outfits",payloadMiddleware(outfitValidation),postOutfitController);
router.delete("/outfits/:id", objectIdMiddleware, deleteOutfitController);
router.put("/outfits/:id", objectIdMiddleware, putOutfitController);

router.put("/users/cambioPlan", cambiarPlanController);

router.post("/recomendaciones", generarRecomendacionController)

router.get("/clima", obtenerClimaController)

module.exports = router;