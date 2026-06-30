const db = require("../config/db");

const listarCursos = (req, res) => {
  const sql = "SELECT * FROM cursos";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al listar cursos",
        error: err.message
      });
    }

    res.json(results);
  });
};

const obtenerCursoPorId = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM cursos WHERE id = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al consultar curso",
        error: err.message
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: "Curso no encontrado"
      });
    }

    res.json(results[0]);
  });
};

const registrarCurso = (req, res) => {
  const { codigo, nombre, creditos, docente } = req.body;

  const sql = `
    INSERT INTO cursos (codigo, nombre, creditos, docente)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [codigo, nombre, creditos, docente], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al registrar curso",
        error: err.message
      });
    }

    res.status(201).json({
      mensaje: "Curso registrado correctamente",
      id: result.insertId
    });
  });
};

const actualizarCurso = (req, res) => {
  const { id } = req.params;
  const { codigo, nombre, creditos, docente } = req.body;

  const sql = `
    UPDATE cursos
    SET codigo = ?, nombre = ?, creditos = ?, docente = ?
    WHERE id = ?
  `;

  db.query(sql, [codigo, nombre, creditos, docente, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al actualizar curso",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Curso no encontrado"
      });
    }

    res.json({
      mensaje: "Curso actualizado correctamente"
    });
  });
};

const eliminarCurso = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM cursos WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        mensaje: "Error al eliminar curso",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Curso no encontrado"
      });
    }

    res.json({
      mensaje: "Curso eliminado correctamente"
    });
  });
};

module.exports = {
  listarCursos,
  obtenerCursoPorId,
  registrarCurso,
  actualizarCurso,
  eliminarCurso
};