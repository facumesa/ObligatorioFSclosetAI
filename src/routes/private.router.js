const express = require("express");
const router = express.Router();

const {
    getPrendaController,
    getPrendasController,
    postPrendaController,
    deletePrendaController,
    putPrendaController
} = require("../controllers/prenda.controller")
const payloadMiddleware = require("../middlewares/payload.middleware");
const prendaSchema = require("../models/schemas/prenda.schema")

router.get("/prendas", getPrendasController);
router.get("/prendas/:id", getPrendaController);
router.post("/prendas", payloadMiddleware(prendaSchema) ,postPrendaController);
router.delete("/prendas/:id", deletePrendaController);
router.put("/prendas/:id", putPrendaController);

module.exports = router;