const menuScreen = document.querySelector("#menu-screen");
const controlsScreen = document.querySelector("#controls-screen");
const gameScreen = document.querySelector("#game-screen");
const backButton = document.querySelector("#back-button");
const startButton = document.querySelector("#start-button");
const controlsButton = document.querySelector("#controls-button");
const menuButton = document.querySelector("#menu-screen-button");

startButton.addEventListener("click", () => {
     gameScreen.classList.remove("hidden");
     menuScreen.classList.add("hidden");
});

controlsButton.addEventListener("click", () => {
     controlsScreen.classList.remove("hidden");
     menuScreen.classList.add("hidden");
});

backButton.addEventListener("click", () => {
     controlsScreen.classList.add("hidden");
     menuScreen.classList.remove("hidden");
});

menuButton.addEventListener("click", () => {
     gameScreen.classList.add("hidden");
     menuScreen.classList.remove("hidden");
});

// CANVAS DEL TABLERO
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// CANVAS DE LA SIGUIENTE PIEZA
const nextCanvas = document.getElementById("next-piece-canvas");
const nextCtx = nextCanvas.getContext("2d");

// Tamaño de cada bloque en píxeles.
const cellsize = 30;

// FORMAS DE LAS PIEZAS
// 1 = bloque; 0 = hueco.
const shapes = {
     I: [[1], [1], [1], [1]],
     O: [
          [1, 1],
          [1, 1],
     ],
     T: [
          [1, 0],
          [1, 1],
          [1, 0],
     ],
     L: [
          [1, 0],
          [1, 0],
          [1, 1],
     ],
     J: [
          [0, 1],
          [0, 1],
          [1, 1],
     ],
     S: [
          [1, 0],
          [1, 1],
          [0, 1],
     ],
     Z: [
          [0, 1],
          [1, 1],
          [1, 0],
     ],
};

// COLORES DE LAS PIEZAS
const colors = {
     I: "cyan",
     O: "yellow",
     T: "purple",
     L: "orange",
     J: "blue",
     S: "red",
     Z: "green",
};

// Tipos disponibles para elegir al azar.
const letters = ["I", "O", "T", "L", "J", "S", "Z"];

// FUNCIÓN PARA DIBUJAR UN BLOQUE EN EL TABLERO
const drawBlock = (column, row, color) => {
     ctx.fillStyle = color;

     ctx.fillRect(column * cellsize, row * cellsize, cellsize, cellsize);
};

// CUADRÍCULA DEL TABLERO
ctx.strokeStyle = "#384475";
ctx.lineWidth = 1;

// Líneas verticales.
for (let i = 1; i < canvas.width / cellsize; i++) {
     ctx.beginPath();
     ctx.moveTo(cellsize * i, 0);
     ctx.lineTo(cellsize * i, canvas.height);
     ctx.stroke();
}

// Líneas horizontales.
for (let i = 1; i < canvas.height / cellsize; i++) {
     ctx.beginPath();
     ctx.moveTo(0, cellsize * i);
     ctx.lineTo(canvas.width, cellsize * i);
     ctx.stroke();
}

// SELECCIÓN DE LA PIEZA ACTUAL
const randomIndex = Math.floor(Math.random() * letters.length);
const pieceChosen = letters[randomIndex];

const shape = shapes[pieceChosen];
const color = colors[pieceChosen];

// Posición inicial: quinta columna y primera fila.
const initialColumn = 4;
const initialRow = 0;

// DIBUJO DE LA PIEZA ACTUAL
for (let i = 0; i < shape.length; i++) {
     for (let j = 0; j < shape[i].length; j++) {
          if (shape[i][j] === 1) {
               drawBlock(initialColumn + j, initialRow + i, color);
          }
     }
}

// SELECCIÓN DE LA SIGUIENTE PIEZA
const nextRandomIndex = Math.floor(Math.random() * letters.length);
const nextPieceChosen = letters[nextRandomIndex];

const nextShape = shapes[nextPieceChosen];
const nextColor = colors[nextPieceChosen];

// Posición en píxeles para centrarla en el Canvas pequeño.
const previewX = (nextCanvas.width - nextShape[0].length * cellsize) / 2;

const previewY = (nextCanvas.height - nextShape.length * cellsize) / 2;

// DIBUJO DE LA SIGUIENTE PIEZA
nextCtx.fillStyle = nextColor;

for (let i = 0; i < nextShape.length; i++) {
     for (let j = 0; j < nextShape[i].length; j++) {
          if (nextShape[i][j] === 1) {
               nextCtx.fillRect(
                    previewX + j * cellsize,
                    previewY + i * cellsize,
                    cellsize,
                    cellsize,
               );
          }
     }
}
