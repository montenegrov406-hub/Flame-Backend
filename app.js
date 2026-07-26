require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conexion = require("./config/database");

const usuarioRoutes = require("./routes/usuarioRoutes");
const publicacionRoutes = require("./routes/publicacionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use(usuarioRoutes);
app.use(publicacionRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.send("🚀 API de Red Social funcionando");
});

// Ruta para probar MySQL (Usuarios)
app.get("/usuarios", (req, res) => {

    conexion.query("SELECT * FROM usuarios", (error, resultados) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);

    });

});

// Ruta para probar Publicaciones
app.get("/publicaciones", (req, res) => {

    conexion.query(
        `SELECT publicaciones.*, usuarios.nombre
         FROM publicaciones
         INNER JOIN usuarios
         ON publicaciones.usuario_id = usuarios.id`,
        (error, resultados) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json(resultados);

        }
    );

});

app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});