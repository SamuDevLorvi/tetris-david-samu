
const menuScreen = document.querySelector("#menu-screen")
const controlsScreen = document.querySelector("#controls-screen")
const gameScreen = document.querySelector("#game-screen")
const backButton = document.querySelector("#back-button")
const startButton = document.querySelector("#start-button")
const controlsButton = document.querySelector("#controls-button")
const menuButton = document.querySelector("#menu-screen-button")

startButton.addEventListener("click",()=>{
     gameScreen.classList.remove("hidden")
     menuScreen.classList.add("hidden")
})

controlsButton.addEventListener("click",()=>{
     controlsScreen.classList.remove("hidden")
     menuScreen.classList.add("hidden")
})

backButton.addEventListener("click",()=>{
     controlsScreen.classList.add("hidden")
     menuScreen.classList.remove("hidden")
})

menuButton.addEventListener("click",()=>{
     gameScreen.classList.add("hidden")
     menuScreen.classList.remove("hidden")
})



const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const cellsize = 30;

//elige color de las,lineas
ctx.strokeStyle = "#384475";
//establece grosor
ctx.lineWidth = 1;

//dibujo de lineas verticales
for (let i = 1; i < 10; i++) {
     //empieza un trazado nuevo
     ctx.beginPath();
     //defines punto de inicio
     ctx.moveTo(cellsize * i, 0);
     //define hasta donde se va a dibujar la linea una linea hasta abajo del lienzo
     ctx.lineTo(cellsize * i, canvas.height);
     //pinta el trazado
     ctx.stroke();
}

//dibujo de lineas horizontales
for (let i = 1; i < 20; i++) {
     ctx.beginPath();
     ctx.moveTo(0, cellsize * i);
     ctx.lineTo(canvas.height, cellsize * i);
     ctx.stroke();
}
