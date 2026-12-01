// setup canvas

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

// function to generate random number

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//cursor tracking
const pushRadius = 100;
document.addEventListener("mousemove", cursorPush);
  
function cursorPush(mouse) {
    for (const digit of digits){
        const dx = digit.x - mouse.clientX;
        const dy = digit.y - mouse.clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);
    
        if (distance < pushRadius){

        }
    }
}

//spawn button
let currentBlocks = 0;
const spawner = document.querySelector("button");
spawner.addEventListener("click", spawnDigit);

function spawnDigit() {
    currentBlocks++;
    console.log("Spawned!");
    console.log(currentBlocks);
}

//some constants for digit block measurements
const digitW = 20; //width
const digitH = 60; //height

// class to define digit block
class digit {
  constructor(x, y, dX, dY) {
    this.x = x; //random initial position
    this.y = y;

    this.dX = 0; //initially at rest
    this.dY = 0;
  }

  draw() {
    ctx.fillStyle("#cff6ff");
    ctx.fillRect(this.x, this.y, digitW, digitH);
  }

  update() {
    if (this.x + digitW >= width) { //bounce off right border
      this.dX = -this.dX;
    }

    if (this.x - digitW <= 0) { //bounce off left border
      this.dX = -this.dX;
    }

    if (this.y + digitH >= height) { //bounce off bottom border
      this.dY = -this.dY;
    }

    if (this.y - digitH <= 0) { //bounce off top border
      this.dY = -this.dY;
    }

    this.x += this.dX;
    this.y += this.dY;
  }

  collisionDetect() {
    for (const ball of balls) {
      if (this !== ball) {
        const dx = this.x - ball.x;
        const dy = this.y - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.size + ball.size) {
        //Attempt at realistic collision - sorta works but balls get stuck sometimes
        
        //   let v1X = ball.velX;
        //   let v1Y = ball.velY
        //   let m1 = ball.size;

        //   let v2X = this.velX;
        //   let v2Y = this.velY
        //   let m2 = this.size;

        //   ball.velX = (2*m2*v2X + v1X*(m1-m2))/(m1 + m2);
        //   ball.velY = (2*m2*v2Y + v1Y*(m1-m2))/(m1 + m2);

        //   this.velX = (2*m1*v1X + v2X*(m2-m1))/(m1 + m2);
        //   this.velY = (2*m1*v1Y + v2Y*(m2-m1))/(m1 + m2);

        //   ball.velX = ((m1*v1X + m2*v2X) - m2*(v1X-v2X))/(m1 + m2);
        //   ball.velY = ((m1*v1Y + m2*v2Y) - m2*(v1Y-v2Y))/(m1 + m2);

        //   this.velX = ((m1*v1X + m2*v2X) - m1*(v2X-v1X))/(m1 + m2);
        //   this.velY = ((m1*v1Y + m2*v2Y) - m1*(v2Y-v1Y))/(m1 + m2);
        }
      }
    }
  }
}

const digits = [];

while (digits.length < currentBlocks) {
  const digit = new digit(
    // digit position always drawn at least one digit width
    // away from the edge of the canvas, to avoid drawing errors
    random(0 + digitW, width - digitW),
    random(0 + digitH, height - digitH),
    0,
    0,
  );

  digits.push(digit);
}

function loop() {
  ctx.fillStyle = "#000306";
  ctx.fillRect(0, 0, width, height);

  for (const digit of digits) {
    digit.draw();
    digit.update();
    digit.collisionDetect();
  }

  requestAnimationFrame(loop);
}

loop();