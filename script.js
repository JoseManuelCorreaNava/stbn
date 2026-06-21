// ==========================================
// 1. TU MENSAJE PARA ESTEBAN
// ==========================================
const mensajePadre = "Hola, Esteban. Me gustaría escribirte hoy porque sé que es el Día del Padre y porque, aunque no te corresponde, haces cosas que un padre haría por su hijo. Es por eso que te aprecio bastante. También sé que haces demasiadas cosas por mí, como regalarme libros, ayudarme con cosas de la escuela, comprarme materiales y otras cosas, sin pedir nada a cambio. Hay muchísimas más cosas que has hecho por mí, y por eso quería agradecerte todo lo que haces hoy en el día del padre. Te quiero mucho, Esteban.";

// ==========================================
// CONFIGURACIÓN DEL JUEGO
// ==========================================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const bgMusic = document.getElementById("bgMusic");

// Paleta de colores para los bloques
const coloresBloques = ["#2980b9", "#16a085", "#e67e22", "#8e44ad"]; 

// Variables de la pelota
let ballRadius = 8;
let x = canvas.width / 2;
let y = canvas.height - 30;
let dx = 3; 
let dy = -3; 

// Variables de la paleta
let paddleHeight = 12;
let paddleWidth = 90;
let paddleX = (canvas.width - paddleWidth) / 2;
let rightPressed = false;
let leftPressed = false;

// Variables de los bloques
let brickRowCount = 4;
let brickColumnCount = 6;
let brickWidth = 80;
let brickHeight = 25;
let brickPadding = 12;
let brickOffsetTop = 40;
let brickOffsetLeft = 30;

let bricks = [];
let totalBricks = brickRowCount * brickColumnCount;
let bricksDestroyed = 0;

for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}

// Lógica para dividir tu mensaje entre los bloques
const palabras = mensajePadre.split(" ");
const palabrasPorBloque = Math.ceil(palabras.length / totalBricks);
let indicePalabraActual = 0;
const messageProgressEl = document.getElementById("message-progress");

// Controles
document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function keyDownHandler(e) {
    if (e.key == "Right" || e.key == "ArrowRight") rightPressed = true;
    else if (e.key == "Left" || e.key == "ArrowLeft") leftPressed = true;
}

function keyUpHandler(e) {
    if (e.key == "Right" || e.key == "ArrowRight") rightPressed = false;
    else if (e.key == "Left" || e.key == "ArrowLeft") leftPressed = false;
}

function mouseMoveHandler(e) {
    let relativeX = e.clientX - canvas.getBoundingClientRect().left;
    if (relativeX > 0 && relativeX < canvas.width) {
        paddleX = relativeX - paddleWidth / 2;
    }
}

// Detección de colisiones
function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            let b = bricks[c][r];
            if (b.status == 1) {
                if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
                    dy = -dy; 
                    b.status = 0; 
                    bricksDestroyed++;
                    revelarMensaje();

                    if (bricksDestroyed === totalBricks) {
                        terminarJuego();
                    }
                }
            }
        }
    }
}

function revelarMensaje() {
    let palabrasAñadir = palabras.slice(indicePalabraActual, indicePalabraActual + palabrasPorBloque);
    indicePalabraActual += palabrasPorBloque;
    
    messageProgressEl.innerHTML += palabrasAñadir.join(" ") + " ";
    messageProgressEl.style.color = "#ecf0f1"; 
    setTimeout(() => messageProgressEl.style.color = "#bdc3c7", 300);
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#7f8c8d";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, canvas.height - paddleHeight - 10, paddleWidth, paddleHeight);
    ctx.fillStyle = "#34495e";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#2c3e50";
    ctx.strokeRect(paddleX, canvas.height - paddleHeight - 10, paddleWidth, paddleHeight);
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status == 1) {
                let brickX = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                let brickY = (r * (brickHeight + brickPadding)) + brickOffsetTop;
                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;
                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);
                ctx.fillStyle = coloresBloques[r % coloresBloques.length];
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

let gameAnimationId;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    collisionDetection();

    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }
    if (y + dy < ballRadius) {
        dy = -dy;
    } else if (y + dy > canvas.height - ballRadius - 10) {
        if (x > paddleX && x < paddleX + paddleWidth) {
            let hitPoint = x - (paddleX + paddleWidth / 2);
            dx = hitPoint * 0.15;
            dy = -dy;
        } else if (y + dy > canvas.height) {
            x = canvas.width / 2;
            y = canvas.height - 30;
            dx = 3 * (Math.random() > 0.5 ? 1 : -1);
            dy = -3;
            paddleX = (canvas.width - paddleWidth) / 2;
        }
    }

    if (rightPressed && paddleX < canvas.width - paddleWidth) {
        paddleX += 7;
    } else if (leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    x += dx;
    y += dy;

    if(bricksDestroyed < totalBricks) {
        gameAnimationId = requestAnimationFrame(draw);
    }
}

function terminarJuego() {
    cancelAnimationFrame(gameAnimationId);
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("final-screen").classList.remove("hidden");
    document.getElementById("full-message-display").innerHTML = mensajePadre;
}

// LÓGICA DEL BOTÓN DE INICIO
document.getElementById("start-btn").addEventListener("click", () => {
    // 1. Ocultar pantalla de inicio
    document.getElementById("start-screen").classList.add("hidden");
    // 2. Mostrar la pantalla del juego
    document.getElementById("game-screen").classList.remove("hidden");
    // 3. Reproducir música
    bgMusic.play().catch(error => {
        console.log("El navegador bloqueó el audio automático.", error);
    });
    // 4. Iniciar el juego
    draw();
});