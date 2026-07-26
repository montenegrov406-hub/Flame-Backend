const express = require("express");
const router = express.Router();

const publicacionController = require("../controllers/publicacionController");

// Crear publicación
router.post("/publicaciones", publicacionController.crearPublicacion);

// Obtener todas las publicaciones (Feed)
router.get("/publicaciones", publicacionController.obtenerPublicaciones);

module.exports = router;