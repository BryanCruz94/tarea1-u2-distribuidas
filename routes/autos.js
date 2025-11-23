const express = require('express');
const router = express.Router();

const pool = require("../database/database.js");

router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query("Select * from auto");
        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({ "Error: ": "Error de bdd" });
        console.log("Error: " + error);
    }
})

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query("Select * from auto where id=?", [id]);
        res.status(200).json(rows[0]);

    } catch (error) {
        res.status(500).json({ "Error: ": "Error de bdd" });
        console.log("Error: " + error);
    }
});

router.post('/', async (req, res) => {
    try {
        const { marca, modelo, placa, concesionario_id } = req.body;

        const [result] = await pool.query(
            "insert into auto (marca, modelo, placa, concesionario_id) values (?, ?, ?, ?)",
            [marca, modelo, placa, concesionario_id]
        );

        res.status(201).json({mensaje: "Auto Guardado", id: result.insertId});
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al guardar" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { marca, modelo, placa, concesionario_id } = req.body;

        await pool.query(
            "update auto set marca=?, modelo=?, placa=?, concesionario_id=? where id=?",
            [marca, modelo, placa, concesionario_id, id]
        );

        const [rows] = await pool.query("select * from auto where id=?", [id]);

        res.status(201).json(rows[0]);
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al actualizar concesionario" });
    }
})

// Eliminar un auto
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("delete from auto where id=?", [id]);
        res.status(200).json({"Mensaje": "Se ha eliminado el auto"});
    } catch (error) {
        console.log("Error: " + error);
        res.status(500).json({ "Error: ": "Error al eliminar auto" });
    }
});

module.exports = router;
