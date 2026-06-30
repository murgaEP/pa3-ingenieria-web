require("dotenv").config();

const express = require("express");
const cors = require("cors");

const estudiantesRoutes = require("./routes/estudiantes.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/estudiantes", estudiantesRoutes);

app.get("/", (req, res) => {
  res.send("Microservicio de estudiantes funcionando");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor de estudiantes corriendo en puerto ${PORT}`);
});