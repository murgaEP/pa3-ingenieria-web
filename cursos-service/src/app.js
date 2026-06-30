require("dotenv").config();

const express = require("express");
const cors = require("cors");

const cursosRoutes = require("./routes/cursos.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/cursos", cursosRoutes);

app.get("/", (req, res) => {
  res.send("Microservicio de cursos funcionando");
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Servidor de cursos corriendo en puerto ${PORT}`);
});