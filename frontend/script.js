const API_ESTUDIANTES = "http://localhost:3001/api/estudiantes";
const API_CURSOS = "http://localhost:3002/api/cursos";

const formEstudiante = document.getElementById("formEstudiante");
const listaEstudiantes = document.getElementById("listaEstudiantes");

const formCurso = document.getElementById("formCurso");
const listaCursos = document.getElementById("listaCursos");

async function cargarEstudiantes() {
  try {
    const response = await fetch(API_ESTUDIANTES);
    const estudiantes = await response.json();

    listaEstudiantes.innerHTML = "";

    estudiantes.forEach((estudiante) => {
      const div = document.createElement("div");
      div.classList.add("item");

      div.innerHTML = `
        <strong>${estudiante.nombres} ${estudiante.apellidos}</strong>
        Código: ${estudiante.codigo}<br>
        Correo: ${estudiante.correo}<br>
        Carrera: ${estudiante.carrera}
      `;

      listaEstudiantes.appendChild(div);
    });
  } catch (error) {
    listaEstudiantes.innerHTML = "<p>Error al cargar estudiantes.</p>";
  }
}

async function cargarCursos() {
  try {
    const response = await fetch(API_CURSOS);
    const cursos = await response.json();

    listaCursos.innerHTML = "";

    cursos.forEach((curso) => {
      const div = document.createElement("div");
      div.classList.add("item");

      div.innerHTML = `
        <strong>${curso.nombre}</strong>
        Código: ${curso.codigo}<br>
        Créditos: ${curso.creditos}<br>
        Docente: ${curso.docente}
      `;

      listaCursos.appendChild(div);
    });
  } catch (error) {
    listaCursos.innerHTML = "<p>Error al cargar cursos.</p>";
  }
}

formEstudiante.addEventListener("submit", async (e) => {
  e.preventDefault();

  const estudiante = {
    codigo: document.getElementById("codigoEstudiante").value,
    nombres: document.getElementById("nombresEstudiante").value,
    apellidos: document.getElementById("apellidosEstudiante").value,
    correo: document.getElementById("correoEstudiante").value,
    carrera: document.getElementById("carreraEstudiante").value
  };

  await fetch(API_ESTUDIANTES, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(estudiante)
  });

  formEstudiante.reset();
  cargarEstudiantes();
});

formCurso.addEventListener("submit", async (e) => {
  e.preventDefault();

  const curso = {
    codigo: document.getElementById("codigoCurso").value,
    nombre: document.getElementById("nombreCurso").value,
    creditos: Number(document.getElementById("creditosCurso").value),
    docente: document.getElementById("docenteCurso").value
  };

  await fetch(API_CURSOS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(curso)
  });

  formCurso.reset();
  cargarCursos();
});

cargarEstudiantes();
cargarCursos();