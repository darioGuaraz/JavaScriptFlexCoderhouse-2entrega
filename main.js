// datos de los Pokemon
const pokemones = [
  { nombre: "Pikachu", ataque: 55 },
  { nombre: "Charmander", ataque: 52 },
  { nombre: "Bulbasaur", ataque: 49 },
  { nombre: "Squirtle", ataque: 48 },
  { nombre: "Pidgeot", ataque: 50 },
];

//  DOM
const inicio = document.getElementById("inicio");
const batalla = document.getElementById("batalla");
const saludo = document.getElementById("saludo");
const pokemonesDiv = document.getElementById("pokemones");
const resultadoDiv = document.getElementById("resultado");
const btnNombre = document.getElementById("btnNombre");
const nombreInput = document.getElementById("nombreEntrenador");
const btnReiniciar = document.getElementById("btnReiniciar");
const listaHistorial = document.getElementById("listaHistorial");
const historialSection = document.getElementById("historial");

// variables del jugador
let entrenador = "";
let victorias = 0;
let derrotas = 0;
let historial = [];

// cargar datos previos del localStorage
if (localStorage.getItem("entrenador")) {
  entrenador = localStorage.getItem("entrenador");
  victorias = parseInt(localStorage.getItem("victorias")) || 0;
  derrotas = parseInt(localStorage.getItem("derrotas")) || 0;
  historial = JSON.parse(localStorage.getItem("historial")) || [];
  mostrarHistorial();
  inicio.classList.add("oculto");
  batalla.classList.remove("oculto");
  saludo.textContent = `Hola ${entrenador}, tienes ${victorias} victorias y ${derrotas} derrotas.`;
  generarBotones();
}

// Guardar nombre del entrenador
btnNombre.addEventListener("click", () => {
  let nombreValido = nombreInput.value.trim();

  while (nombreValido === "") {
    alert("Por favor ingresa tu nombre.");
    return; // se detiene hasta que el usuario inputee
  }

  entrenador = nombreValido;
  localStorage.setItem("entrenador", entrenador);

  inicio.classList.add("oculto");
  batalla.classList.remove("oculto");

  saludo.textContent = `Hola ${entrenador}, tienes ${victorias} victorias y ${derrotas} derrotas.`;
  generarBotones();
});

// Generar botones de elección de Pokémon
function generarBotones() {
  pokemonesDiv.innerHTML = "";
  pokemones.forEach((poke) => {
    const btn = document.createElement("button");
    btn.textContent = poke.nombre;
    btn.addEventListener("click", () => iniciarBatalla(poke));
    pokemonesDiv.appendChild(btn);
  });
}

// Lógica de la batalla
function iniciarBatalla(pokemonJugador) {
  const pokemonRival = pokemones[Math.floor(Math.random() * pokemones.length)];

  let resultado = "";
  if (pokemonJugador.ataque > pokemonRival.ataque) {
    resultado = `¡${pokemonJugador.nombre} gana contra ${pokemonRival.nombre}! ✔️`;
    victorias++;
  } else if (pokemonJugador.ataque < pokemonRival.ataque) {
    resultado = `Tu ${pokemonJugador.nombre} fue derrotado por ${pokemonRival.nombre} ❌`;
    derrotas++;
  } else {
    resultado = `Fua! la batalla entre ${pokemonJugador.nombre} y ${pokemonRival.nombre} resulto en empate 🟰`;
  }

  resultadoDiv.textContent = resultado;
  btnReiniciar.classList.remove("oculto");

  // Guardar resultados
  localStorage.setItem("victorias", victorias);
  localStorage.setItem("derrotas", derrotas);

  const registro = `${entrenador} eligió ${pokemonJugador.nombre} vs ${pokemonRival.nombre} → ${resultado}`;
  historial.push(registro);
  localStorage.setItem("historial", JSON.stringify(historial));

  mostrarHistorial();

  // actualizar saludo despues de cada batalla
  saludo.textContent = `Hola ${entrenador}, tienes ${victorias} victorias y ${derrotas} derrotas.`;
}

// reiniciar batalla
btnReiniciar.addEventListener("click", () => {
  localStorage.clear(); // limpiar localstorage

  // resetear variables
  victorias = 0;
  derrotas = 0;
  historial = [];
  entrenador = "";

  // limpiar interfaz
  resultadoDiv.textContent = "";
  listaHistorial.innerHTML = "";
  saludo.textContent = "Juego reiniciado. Ingresa tu nombre para comenzar.";

  // mostrar pantalla de inicio de nuevo
  batalla.classList.add("oculto");
  inicio.classList.remove("oculto");
  pokemonesDiv.innerHTML = "";

  // ocultar btn de reinicio
  btnReiniciar.classList.add("oculto");
});

// mostrar historial en pantalla
function mostrarHistorial() {
  historialSection.classList.remove("oculto");
  listaHistorial.innerHTML = "";

  const ultimasCinco = historial.slice(-5); // ultiomas 5 batallas
  ultimasCinco.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listaHistorial.appendChild(li);
  });
}

// borrar historial
const btnBorrarHistorial = document.createElement("button");
btnBorrarHistorial.textContent = "Borrar Historial";
btnBorrarHistorial.addEventListener("click", () => {
  historial = [];
  localStorage.removeItem("historial");
  mostrarHistorial();
});
historialSection.appendChild(btnBorrarHistorial);
