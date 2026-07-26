const usuarioModel = require("../models/usuarioModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registrarUsuario = async (req, res) => {

    try {

        const { nombre, correo, password } = req.body;

        const passwordEncriptado = await bcrypt.hash(password, 10);

        usuarioModel.crearUsuario(
            {
                nombre,
                correo,
                password: passwordEncriptado
            },
            (error, resultado) => {

                if (error) {
                    return res.status(500).json(error);
                }

                res.json({
                    mensaje: "Usuario registrado correctamente"
                });

            }
        );

    } catch (error) {

        res.status(500).json(error);

    }

};

const loginUsuario = (req, res) => {

    const { correo, password } = req.body;

    usuarioModel.buscarPorCorreo(correo, async (error, resultados) => {

        if (error) {
            return res.status(500).json(error);
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        const usuario = resultados[0];

        const coincide = await bcrypt.compare(password, usuario.password);

        if (!coincide) {
            return res.status(401).json({
                mensaje: "Contraseña incorrecta"
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                correo: usuario.correo
            },
            "mi_clave_secreta",
            {
                expiresIn: "1h"
            }
        );

        res.json({
            mensaje: "Login correcto",
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        });

    });

};

module.exports = {
    registrarUsuario,
    loginUsuario
};