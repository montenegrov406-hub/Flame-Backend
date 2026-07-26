const conexion = require("../config/database");

// Crear una publicación
const crearPublicacion = (datos, callback) => {

    const sql = `
        INSERT INTO publicaciones (usuario_id, contenido, imagen)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [datos.usuario_id, datos.contenido, datos.imagen],
        callback
    );

};

// Obtener todas las publicaciones
const obtenerPublicaciones = (callback) => {

    const sql = `
        SELECT
            publicaciones.id,
            publicaciones.contenido,
            publicaciones.imagen,
            publicaciones.fecha,
            usuarios.nombre
        FROM publicaciones
        INNER JOIN usuarios
        ON publicaciones.usuario_id = usuarios.id
        ORDER BY publicaciones.fecha DESC
    `;

    conexion.query(sql, callback);

};

module.exports = {
    crearPublicacion,
    obtenerPublicaciones
};  