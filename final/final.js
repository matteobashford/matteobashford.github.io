//This code was built off of what we did in ICA13: Balls! and heavily adjusted for this project
const forceMultiplier = 1.5;

// setup canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

// function to generate random number
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//some constants for digit block measurements
const digitW = 25; //width
const digitH = 40; //height

// class to define digit block
class Digit {
  constructor(x, y, dX, dY, angle, pushMag, pushState, slotted, slottable, value) {
    this.x = x; //random initial position
    this.y = y;

    this.dX = dX; //velocities, spawn at 0
    this.dY = dY;
    this.angle = angle; //direction block is being pushed, convention to start at 0
    this.pushMag = pushMag //magnitude of cursor force

    this.pushState = pushState; //boolean to track if block is currently within cursor push radius

    this.slotted = slotted; //boolean to track if block has been pushed into a slot of the phone number
    this.slottable = slottable; //boolean that turns false temporarily after leaving a slot

    this.value = value; //random integer 0-9 to be displayed on block
  }

  //draws the digit onto the canvas
  draw() {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#f7562d"
    ctx.fillStyle = "#67f5d2";
    ctx.beginPath();
    ctx.moveTo(this.x - digitW/2, this.y - digitH/2); //go to top left corner, center is (x,y)
    ctx.lineTo(this.x + digitW/2, this.y - digitH/2); //top side (draw line from top left to top right)
    ctx.lineTo(this.x + digitW/2, this.y + digitH/2); //right side (draw line from top right to bottom right)
    ctx.lineTo(this.x - digitW/2, this.y + digitH/2); //bottom side (draw line from bottom right to bottom left)
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    //draw number on block
    ctx.font = "30px monospace"
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.textRendering = "optimizeLegibility";
    ctx.fillStyle = "rgb(1 6 10)";
    ctx.fillText(this.value, this.x, this.y);
  }

  //updates the position and motion of the block every "frame", and checks if it hits a wall
  update() {
    if (this.x + digitW/2 >= width) { //bounce off right border
      this.x -= digitW/4;
      this.dX = -this.dX;
    }

    if (this.x - digitW/2 <= 0) { //bounce off left border
      this.x += digitW/4;
      this.dX = -this.dX;
    }

    if (this.y + digitH/2 >= height) { //bounce off bottom border
      this.y -= digitW/4;
      this.dY = -this.dY;
    }

    if (this.y - digitH/2 <= 0) { //bounce off top border
      this.y += digitW/4;
      this.dY = -this.dY;
    }

    if (this.pushState && cursorMoving) {
      // if (this.dX == 0) {
      //   this.dX = forceMultiplier * Math.sin(this.angle);
      // } else 
        
      this.dX += (forceMultiplier**2) * 0.02*Math.sin(this.angle);
      
      // if (this.dY == 0) {
      //   this.dY = forceMultiplier * Math.cos(this.angle);
      // } else 
        
      this.dY += (forceMultiplier**2) * 0.02*Math.cos(this.angle);
    } 
    
    else {
      const decay = 99/100; //velocity decay
      if (Math.abs(this.dX) <= (1-decay)) {
        this.dX = 0;
      } else this.dX *= decay;

      if (Math.abs(this.dY) <= (1-decay)) {
        this.dY = 0;
      } else this.dY *= decay;
    }

    this.x += this.dX;
    this.y += this.dY;
  }

  checkSlot() {
    if (this.y > baseline - digitW/2 && this.y < baseline + digitW/2) {
      if (this.x > slot1 - digitW/2 && this.x < slot1 + digitW/2) {
          this.slotted = true;
          phoneNumber[0] = this.value;
          this.dX = this.dY = 0;
          this.x = slot1;
          this.y = baseline;
      } else if (this.x > slot2 - digitW/2 && this.x < slot2 + digitW/2) {
          this.slotted = true;
          phoneNumber[1] = this.value;
          this.dX = this.dY = 0;
          this.x = slot2;
          this.y = baseline;
      } else if (this.x > slot3 - digitW/2 && this.x < slot3 + digitW/2) {
          this.slotted = true;
          phoneNumber[2] = this.value;
          this.dX = this.dY = 0;
          this.x = slot3;
          this.y = baseline;
      } else if (this.x > slot4 - digitW/2 && this.x < slot4 + digitW/2) {
          this.slotted = true;
          phoneNumber[3] = this.value;
          this.dX = this.dY = 0;
          this.x = slot4;
          this.y = baseline;
      } else if (this.x > slot5 - digitW/2 && this.x < slot5 + digitW/2) {
          this.slotted = true;
          phoneNumber[4] = this.value;
          this.dX = this.dY = 0;
          this.x = slot5;
          this.y = baseline;
      } else if (this.x > slot6 - digitW/2 && this.x < slot6 + digitW/2) {
          this.slotted = true;
          phoneNumber[5] = this.value;
          this.dX = this.dY = 0;
          this.x = slot6;
          this.y = baseline;
      } else if (this.x > slot7 - digitW/2 && this.x < slot7 + digitW/2) {
          this.slotted = true;
          phoneNumber[6] = this.value;
          this.dX = this.dY = 0;
          this.x = slot7;
          this.y = baseline;
      } else if (this.x > slot8 - digitW/2 && this.x < slot8 + digitW/2) {
          this.slotted = true;
          phoneNumber[7] = this.value;
          this.dX = this.dY = 0;
          this.x = slot8;
          this.y = baseline;
      } else if (this.x > slot9 - digitW/2 && this.x < slot9 + digitW/2) {
          this.slotted = true;
          phoneNumber[8] = this.value;
          this.dX = this.dY = 0;
          this.x = slot9;
          this.y = baseline;
      } else if (this.x > slot10 - digitW/2 && this.x < slot10 + digitW/2) {
          this.slotted = true;
          phoneNumber[9] = this.value;
          this.dX = this.dY = 0;
          this.x = slot10;
          this.y = baseline;
      } else if (this.x > slot11 - digitW/2 && this.x < slot11 + digitW/2) {
          this.slotted = true;
          phoneNumber[10] = this.value;
          this.dX = this.dY = 0;
          this.x = slot11;
          this.y = baseline;
      } else this.slotted = false;
    }
  }

  //allows blocks to bounce off of eachother
  collisionDetect() {
    for (const digit of digits) {
      if (this !== digit && !this.slotted && !digit.slotted) {
        const dx = this.x - digit.x;
        const dy = this.y - digit.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < digitW) {
        //Attempt at realistic collision - sorta works but digits get stuck sometimes
        
          let v1X = digit.dX;
          let v1Y = digit.dY
          let m1 = 1;

          let v2X = this.dX;
          let v2Y = this.dY
          let m2 = 1;

          digit.dX = (2*m2*v2X + v1X*(m1-m2))/(m1 + m2);
          digit.dY = (2*m2*v2Y + v1Y*(m1-m2))/(m1 + m2);

          this.dX = (2*m1*v1X + v2X*(m2-m1))/(m1 + m2);
          this.dY = (2*m1*v1Y + v2Y*(m2-m1))/(m1 + m2);

          digit.dX = ((m1*v1X + m2*v2X) - m2*(v1X-v2X))/(m1 + m2);
          digit.dY = ((m1*v1Y + m2*v2Y) - m2*(v1Y-v2Y))/(m1 + m2);

          this.dX = ((m1*v1X + m2*v2X) - m1*(v2X-v1X))/(m1 + m2);
          this.dY = ((m1*v1Y + m2*v2Y) - m1*(v2Y-v1Y))/(m1 + m2);
        }
      }
    }
  }
}

//button for spawning digit blocks
const digits = [];

const spawner = document.getElementById("spawner");
spawner.addEventListener("click", spawnDigit);

function spawnDigit() {
  const digit = new Digit(
    //draw block anywhere within full width, but limit height so it doesn't spawn inside of UI
    random(0 + digitW, width - digitW), //x
    random(height/6, 5*height/6), //y
    0, //dX
    0, //dY
    0, //angle
    0, //push mag
    false, //push state
    false, //slotted
    true, //slottable
    random(0,9) //value
  );

  digits.push(digit);
}

//cursor tracking
document.addEventListener("mousemove", cursorPush);
const pushRadius = 100;
let cursorX;
let cursorY;

let cursorMoving = false;
let timeout;

function cursorStopped() {
  cursorMoving = false;
}
  
function cursorPush(cursor) {
  clearTimeout(timeout);
  timeout = setTimeout(cursorStopped, 300);
  cursorMoving = true;
  cursorX = cursor.clientX;
  cursorY = cursor.clientY;

  for (const digit of digits){
    const dx = digit.x - cursor.clientX;
    const dy = digit.y - cursor.clientY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let cursorAngle = Math.atan2(digit.x - cursor.clientX, digit.y - cursor.clientY) //finds angle between cursor and block with respect to the horizontal

    if (distance < pushRadius && !digit.slotted) {
      digit.pushMag = 1/(distance/pushRadius)**2;
      digit.angle = cursorAngle;
      digit.pushState = true;
    } else digit.pushState = false;
  }
}

//toggle button for cursor border
const toggle = document.getElementById("toggle");
toggle.addEventListener("click", borderToggle);

let border = false;
function borderToggle(){
  if (border) {
    border = false;
  } else border = true;
}

function cursorBorder() {
  if (border) {
    ctx.strokeStyle = "#67f5d2";
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, pushRadius, 0, 2*Math.PI);
    ctx.stroke();
  }
}

//cursor click push ability
document.addEventListener("click", bigPush);
const bigPushRadius = 200;

let clicked = false;
let clickTimeout;

// let removed = false;
// let removedTimeout;

function bigPush(click) {
  
  clearTimeout(clickTimeout);
  clicked = true;
  clickTimeout = setTimeout(clickCheck, 100);

  for (const digit of digits){
    const dx = digit.x - click.clientX;
    const dy = digit.y - click.clientY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let clickAngle = Math.atan2(digit.x - click.clientX, digit.y - click.clientY) //finds angle between cursor and block with respect to the horizontal

    if (distance < bigPushRadius){
      
      // if (digit.slotted) {
      //   clearTimeout(removedTimeout);
      //   removed = true;
      //   removedTimeout = setTimeout(removedCheck, 3000);

      //   digit.slotted = false;
      //   digit.slottable = false;
      // }
      

      if (digit.dX == 0) {
        digit.dX = forceMultiplier * 10*Math.sin(clickAngle);
      } else digit.dX += forceMultiplier * 10*Math.sin(clickAngle);
  
      if (digit.dY == 0) {
        digit.dY = forceMultiplier * 10*Math.cos(clickAngle);
      } else digit.dY += forceMultiplier * 10*Math.cos(clickAngle);
    }
  }
}

// function removedCheck() {
//   removed = false;
//   for (const digit of digits) {
//     if (!digit.slottable) {
//       digit.slottable = true;
//     }
//   }
// }

function clickCheck() {
  clicked = false;
}

function clickAnim() {
  if (clicked && border) {
    ctx.strokeStyle = "#ff99d6";
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, bigPushRadius, 0, 2*Math.PI);
    ctx.stroke();
  }
}

//function to draw the slots that the digits will fit into
//first some position vars (it's a lot but it makes it easier)
const baseline = height/2;
const start = width/2 - 11*digitW;
const slotW = digitW;
const slotH = digitH;
const dashW = slotW/2;
const parW = slotW/2;
const space = slotW/4;

const slot1 = start;

const dash1 = slot1 + (slotW + space);

const slot2 = dash1 + (5*slotW/2);
const slot3 = slot2 + (7*slotW/4);
const slot4 = slot3 + (7*slotW/4);

const dash2 = slot4 + (4*slotW/2);

const slot5 = dash2 + (7*slotW/4);
const slot6 = slot5 + (7*slotW/4);
const slot7 = slot6 + (7*slotW/4);

const dash3 = slot7 + (5*slotW/4);

const slot8 = dash3 + (7*slotW/4);
const slot9 = slot8 + (7*slotW/4);
const slot10 = slot9 + (7*slotW/4);
const slot11 = slot10 + (7*slotW/4);

function drawSlots() {

  // //border cuz
  // ctx.strokeStyle = "#ff99d6";
  // ctx.lineWidth = digitW;
  // ctx.beginPath();
  // ctx.moveTo(0,0);
  // ctx.lineTo(width,0);
  // ctx.lineTo(width,height);
  // ctx.lineTo(0,height);
  // ctx.closePath();
  // ctx.stroke();

  // //phone number slots
  ctx.fillStyle = "#041e38";
  ctx.strokeStyle = "#cff6ff";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.moveTo(slot1 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot1 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot1 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot1 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(dash1, baseline);
  ctx.lineTo(dash1 + dashW, baseline);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(slot2 - slotW/2, baseline, slotW, 2*Math.PI/3, -2*Math.PI/3);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot2 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot2 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot2 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot2 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot3 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot3 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot3 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot3 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot4 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot4 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot4 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot4 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(slot4 + slotW/2, baseline, slotW, -Math.PI/3, Math.PI/3);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(dash2, baseline);
  ctx.lineTo(dash2 + dashW, baseline);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot5 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot5 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot5 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot5 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot6 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot6 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot6 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot6 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot7 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot7 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot7 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot7 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(dash3, baseline);
  ctx.lineTo(dash3 + dashW, baseline);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot8 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot8 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot8 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot8 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot9 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot9 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot9 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot9 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot10 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot10 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot10 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot10 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(slot11 - slotW/2, baseline - slotH/2);
  ctx.lineTo(slot11 + slotW/2, baseline - slotH/2);
  ctx.lineTo(slot11 + slotW/2, baseline + slotH/2);
  ctx.lineTo(slot11 - slotW/2, baseline + slotH/2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

//submit button stuff
let phoneNumber = [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];

const submit = document.getElementById("submit");
submit.addEventListener("click", submitHandler);

function submitHandler() { //0-(000)-000-0000
  let numberStr = "";
  // counter = 0;
  for (const digit of phoneNumber) {
    console.log(numberStr);
    if (digit < 0) {
      alert("Invalid Phone Number : (");
      return;
    } else {
      numberStr += digit;

      if (numberStr.length == 1) { //jump over "-(" and ")-"
        numberStr += "-(";
      } else if (numberStr.length == 6) {
        numberStr += ")-";
      } else if (numberStr.length == 11) { //jump over "-"
        numberStr += "-";
      }
    }
  }

  alert(
    `
    Phone Number: ${numberStr}
    Thank you for giving us your data!`
  );

  //clear input and screen
  for (const digit in digits)
  phoneNumber = [];
}

//loops the canvas and runs proper functions to run interaction
function loop() {
  ctx.fillStyle = "rgb(1 6 10)";
  ctx.fillRect(0, 0, width, height);

  drawSlots();

  for (const digit of digits) {
    digit.draw();
    digit.update();
    digit.collisionDetect();
    digit.checkSlot();
  }

  cursorBorder();
  clickAnim();

  requestAnimationFrame(loop);
}

loop();