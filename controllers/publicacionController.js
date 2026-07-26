const publicacionModel = require("../models/publicacionModel");

// Crear una publicación
const crearPublicacion = (req, res) => {

    const { usuario_id, contenido, imagen } = req.body;

    publicacionModel.crearPublicacion(
        {
            usuario_id,
            contenido,
            imagen
        },
        (error, resultado) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Publicación creada correctamente"
            });

        }
    );

};

// Obtener todas las publicaciones
const obtenerPublicaciones = (req, res) => {

    publicacionModel.obtenerPublicaciones((error, resultados) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);

    });

};

module.exports = {
    crearPublicacion,
    obtenerPublicaciones
};