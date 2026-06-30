const express = require("express");
const router = express.Router();

const estudiantesController = require("../controllers/estudiantes.controller");

router.get("/", estudiantesController.listarEstudiantes);
router.get("/:id", estudiantesController.obtenerEstudiantePorId);
router.post("/", estudiantesController.registrarEstudiante);
router.put("/:id", estudiantesController.actualizarEstudiante);
router.delete("/:id", estudiantesController.eliminarEstudiante);

module.exports = router;