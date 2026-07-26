const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController");

// Registro
router.post("/registro", usuarioController.registrarUsuario);

// Login
router.post("/login", usuarioController.loginUsuario);

module.exports = router;