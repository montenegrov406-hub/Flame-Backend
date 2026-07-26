const conexion = require("../config/database");

const crearUsuario = (datos, callback) => {

    const sql = `
        INSERT INTO usuarios (nombre, correo, password)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [datos.nombre, datos.correo, datos.password],
        callback
    );

};

const buscarPorCorreo = (correo, callback) => {

    const sql = `
        SELECT * FROM usuarios
        WHERE correo = ?
    `;

    conexion.query(sql, [correo], callback);

};

module.exports = {
    crearUsuario,
    buscarPorCorreo
};