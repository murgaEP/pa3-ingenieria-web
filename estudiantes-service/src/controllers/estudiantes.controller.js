const db = require("../config/db");

const listarEstudiantes = (req, res) => {
  const sql = "SELECT * FROM estudiantes";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al listar estudiantes",
        error: err.message
      });
    }

    res.json(results);
  });
};

const obtenerEstudiantePorId = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM estudiantes WHERE id = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al consultar estudiante",
        error: err.message
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: "Estudiante no encontrado"
      });
    }

    res.json(results[0]);
  });
};

const registrarEstudiante = (req, res) => {
  const { codigo, nombres, apellidos, correo, carrera } = req.body;

  const sql = `
    INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [codigo, nombres, apellidos, correo, carrera], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al registrar estudiante",
        error: err.message
      });
    }

    res.status(201).json({
      mensaje: "Estudiante registrado correctamente",
      id: result.insertId
    });
  });
};

const actualizarEstudiante = (req, res) => {
  const { id } = req.params;
  const { codigo, nombres, apellidos, correo, carrera } = req.body;

  const sql = `
    UPDATE estudiantes
    SET codigo = ?, nombres = ?, apellidos = ?, correo = ?, carrera = ?
    WHERE id = ?
  `;

  db.query(sql, [codigo, nombres, apellidos, correo, carrera, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al actualizar estudiante",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Estudiante no encontrado"
      });
    }

    res.json({
      mensaje: "Estudiante actualizado correctamente"
    });
  });
};

const eliminarEstudiante = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM estudiantes WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al eliminar estudiante",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Estudiante no encontrado"
      });
    }

    res.json({
      mensaje: "Estudiante eliminado correctamente"
    });
  });
};

module.exports = {
  listarEstudiantes,
  obtenerEstudiantePorId,
  registrarEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
};