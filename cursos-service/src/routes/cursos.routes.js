const express = require("express");
const router = express.Router();

const cursosController = require("../controllers/cursos.controller");

router.get("/", cursosController.listarCursos);
router.get("/:id", cursosController.obtenerCursoPorId);
router.post("/", cursosController.registrarCurso);
router.put("/:id", cursosController.actualizarCurso);
router.delete("/:id", cursosController.eliminarCurso);

module.exports = router;