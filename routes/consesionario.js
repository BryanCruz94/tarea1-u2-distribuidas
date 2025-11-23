const express = require('express');
const router = express.Router();

const pool = require("../database/database.js");

router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("Select * from concesionario");
        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({ "Error: ": "Error de bdd" });
        console.log("Error: " + error);
    }
})

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("Select * from concesionario where id=?", [id]);
        res.status(200).json(rows[0]);

    } catch (error) {
        res.status(500).json({ "Error: ": "Error de bdd" });
        console.log("Error: " + error);
    }
});

router.post('/', async (req, res) => {
    try {
        const { nombre, direccion, descripcion } = req.body;

        const [result] = await pool.query(
            "INSERT INTO concesionario (nombre, direccion, descripcion) VALUES (?, ?, ?)",
            [nombre, direccion, descripcion]
        );

        res.status(201).json({mensaje: "Dato Guardado", id: result.insertId});
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al guardar" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, direccion, descripcion } = req.body;

        await pool.query(
            "update concesionario set nombre=?, direccion=?, descripcion=? where id=?",
            [nombre, direccion, descripcion, id]
        );

        const [rows] = await pool.query("select * from concesionario where id=?", [id]);

        res.status(201).json(rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al actualizar genero" });
    }
})

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("delete from concesionario where id=?", [id]);
        res.status(200).json({ "Mensaje": "Se ha eliminado el concesionario" });
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al eliminar concesionario" });
    }
});

module.exports = router;
