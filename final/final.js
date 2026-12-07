//This code was built off of what we did in ICA13: Balls! and heavily adjusted for this project

//To Do List:
//Upgrade Collision between digits*
//Add collision to UI elements
//Add collision to slotted digits ✓
//Require big push to remove slotted digits ✓
//Implement "slottable" behavior ✓
//Add color change to slotted digits
//Finalize look and colors
//Upgrade big push animation

//Potentially add charging to big push
//Potentially allow pushing ui elements
//Potentially add stars to background
//Potentially figure out blur layers

//Reorganize, clean, and comment code

//colors from css
const colorPrimary = "rgb(206 246 255"; //#cff6ff
const colorSecondary = "rgb(104 245 210"; //#67f5d2
const colorAccent = "rgb(254 153 213"; //#ff99d6
const colorNeutral = "rgb(4 30 55"; //#041e38
const colorHighlight = "rgb(247 85 44"; //#f7562d

const colorBackground = "rgb(1 6 10"; //#01060a

//adjusts force of normal and big push
const forceMultiplier = 1;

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
  constructor(x, y, dX, dY, angle, pushMag, pushState, boost, slotted, slottable, digit, index) {
    this.x = x; //random initial position
    this.y = y;

    this.dX = dX; //velocities, spawn at 0
    this.dY = dY;
    this.angle = angle; //direction block is being pushed, convention to start at 0
    this.pushMag = pushMag //magnitude of cursor force

    this.pushState = pushState; //boolean to track if block is currently within cursor push radius
    this.boost = boost;

    this.slotted = slotted; //boolean to track if block has been pushed into a slot of the phone number
    this.slottable = slottable; //boolean that turns false temporarily after leaving a slot

    this.digit = digit; //random integer 0-9 to be displayed on block
    this.index = index;
  }

  //draws the digit onto the canvas
  draw() {
    if (this.slotted) {
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ff99d6";
      ctx.fillStyle = "#ff99d6";
    } else {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#f7562d";
      ctx.fillStyle = "#67f5d2";
    }

    if (this.boost){
      for (let i = 6; i >= 0; i--) {
        ctx.strokeStyle = `rgb(254 153 213 / ${100/5*(6 - i)}%)`;
        ctx.fillStyle =  `rgb(254 153 213 / ${100/5*(6 - i)}%)`;
        ctx.beginPath();
        ctx.moveTo(this.x - (i*this.dX) - ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) - ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) + ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) - ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) + ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) + ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) - ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) + ((digitH/2)*((9/10)**i)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // ctx.font = "30px monospace"
        // ctx.textAlign = "center";
        // ctx.textBaseline = "middle";
        // ctx.textRendering = "optimizeLegibility";
        // ctx.fillStyle = "rgb(1 6 10)";
        // ctx.fillText(this.digit, this.x - i*this.dX, this.y - i*this.dY);
      }
    } else {
    ctx.beginPath();
    ctx.moveTo(this.x - digitW/2, this.y - digitH/2); //go to top left corner, center is (x,y)
    ctx.lineTo(this.x + digitW/2, this.y - digitH/2); //top side (draw line from top left to top right)
    ctx.lineTo(this.x + digitW/2, this.y + digitH/2); //right side (draw line from top right to bottom right)
    ctx.lineTo(this.x - digitW/2, this.y + digitH/2); //bottom side (draw line from bottom right to bottom left)
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    
    }
    //draw number on block
    ctx.font = "30px monospace"
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.textRendering = "optimizeLegibility";
    ctx.fillStyle = "rgb(1 6 10)";
    ctx.fillText(this.digit, this.x, this.y);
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
    
    const decay = 99/100; //velocity decay
    if (this.pushState && cursorMoving) {
      this.dX += forceMultiplier * 0.02*Math.sin(this.angle);
      this.dY += forceMultiplier * 0.02*Math.cos(this.angle);
    } else { //kind of optional for this to be an else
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
    console.log(digits[0].slottable);
    for (const slot of slots) {
      if (slot.isOpen && this.slottable) { //slot brick
        if (this.x > slot.x - digitW/2 && this.x < slot.x + digitW/2 && this.y > baseline - digitW/2 && this.y < baseline + digitW/2) {
          this.slotted = true;
          this.slottable = false;
          this.dX = this.dY = 0;
          this.x = slot.x;
          this.y = baseline;
          slot.isOpen = false;
          slot.storedDigit = this.index;
          phoneNumber[slot.index] = this.digit;
        }
      } else if (!slot.isOpen && !this.slotted) { //bounce brick off
        if (this.x + digitW/2 >= slot.x - digitW/2 && this.x - this.dX < slot.x - digitW/2 && this.y + digitH/2 >= baseline - digitH/2 && this.y - digitH/2 <= baseline + digitW/2) { //bounce off left side
          this.x -= digitW/8;
          this.dX = -this.dX;
        }
        if (this.x - digitW/2 <= slot.x + digitW/2 && this.x - this.dX > slot.x + digitW/2 && this.y + digitH/2 >= baseline - digitH/2 && this.y - digitH/2 <= baseline + digitW/2) { //bounce off right side
          this.x += digitW/8;
          this.dX = -this.dX;
        }
        if (this.y + digitH/2 >= baseline - digitH/2 && this.y - this.dY < baseline - digitH/2 && this.x + digitW/2 >= slot.x - digitW/2 && this.x - digitW/2 <= slot.x + digitW/2) { //bounce off top side
          this.y -= digitW/8;
          this.dY = -this.dY;
        }
        if (this.y - digitH/2 <= baseline + digitH/2 && this.y - this.dY > baseline + digitH/2 && this.x + digitW/2 >= slot.x - digitW/2 && this.x - digitW/2 <= slot.x + digitW/2) { //bounce off bottom
          this.y += digitW/8;
          this.dY = -this.dY;
        }
      } else if (!slot.isOpen && slot.storedDigit == this.index){ //make sure brick stays in
        this.dX = this.dY = 0;
        this.x = slot.x;
        this.y = baseline;
      } else {
        // this.slottable = true;
      }
    }
  }

  collisionDetect() {
    for (const digit of digits) {
      if (this !== digit && !this.slotted && !digit.slotted) {
        const dx = Math.abs(this.x - digit.x);
        const dy = Math.abs(this.y - digit.y);

        // const v1 = Math.sqrt(this.dX**2 + this.dY**2);
        // const v2 = Math.sqrt(digit.dX**2 + digit.dY**2);
        
        // const ang1 = Math.atan2(this.dX - digit.dX, this.dY - digit.dY);
        // const ang2 = Math.atan2(digit.dX - this.dX, digit.dY - this.dY);
        
        // const v1X = v1 * Math.sin(ang1);
        // const v1Y = v1 * Math.cos(ang1);
        // const v2X = v2 * Math.sin(ang2);
        // const v2Y = v2 * Math.cos(ang2);

        // if (dx <= digitW && dy <= digitH) {
        //   this.dX = ((v1X + v2X) - (v2X-v1X))/(2);
        //   this.dY = ((v1Y + v2Y) - (v2Y-v1Y))/(2);

        //   digit.dX = ((v1X + v2X) - (v1X-v2X))/(2);
        //   digit.dY = ((v1Y + v2Y) - (v1Y-v2Y))/(2);
        // }



        // const distance = Math.sqrt(dx * dx + dy * dy);

        if (dx <= digitW && dy <= digitH) {
        //Attempt at realistic collision - sorta works but digits get stuck sometimes
        
          let v1X = digit.dX;
          let v1Y = digit.dY;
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
let digitCount = 0;
const spawner = document.getElementById("spawner");
spawner.addEventListener("click", spawnDigit);

function spawnDigit() {
  //random roll for spawning above or below the slots. Height range limited to not spawn in UI elements. This means nothing can spawn in line with slots, oh well
  let randomY;
  if (random(0,1)) {
    randomY = random(height/6, baseline - 2*digitH);
  } else randomY = random(baseline + 2*digitH, 5*height/6);

  const digit = new Digit(
    random(0 + digitW, width - digitW), //x
    randomY, //y
    0, //dX
    0, //dY
    0, //angle
    0, //push mag
    false, //push state
    false, //boost
    false, //slotted
    true, //slottable
    random(0,9), //digit
    digitCount //index
  );

  digits.push(digit);
  digitCount++;
}

const baseline = height/2;
const start = width/2 - 11*digitW;
const slotW = digitW;
const slotH = digitH;
const dash1 = start + (slotW + slotW/4);
let dash2;
let dash3;
let slotXs = [0, start, dash1 + (5*slotW/2)]; //arbitrary 0 at the beginning bc im lazy and don't feel like thinking about 0 index
for (let i = 3; i < 12; i++) {
  if (i == 5) {
    dash2 = slotXs[4] + (4*slotW/2);
    slotXs[i] = dash2 + (7*slotW/4);
  } else if (i == 8) {
    dash3 = slotXs[7] + (5*slotW/4);
    slotXs[i] = dash3 + (7*slotW/4);
  } else slotXs[i] = slotXs[i-1] + (7*slotW/4);
}

class Slot {
  constructor(index, x, isOpen, storedDigit) {
    this.index = index;
    this.x = x;
    this.isOpen = isOpen;
    this.storedDigit = storedDigit;
  }

  draw() {
    ctx.fillStyle = "#041e38";
    ctx.beginPath();
    ctx.moveTo(this.x - slotW/2, baseline - slotH/2);
    ctx.lineTo(this.x + slotW/2, baseline - slotH/2);
    ctx.lineTo(this.x + slotW/2, baseline + slotH/2);
    ctx.lineTo(this.x - slotW/2, baseline + slotH/2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

let slots = [];
for (let i = 1; i < 12; i++) {
  const slot = new Slot (
    i - 1,
    slotXs[i],
    true,
    100
  );
  slots.push(slot);
}

function drawPunctuation() {
  ctx.beginPath();
  ctx.arc(slotXs[2] - slotW/2, baseline, slotW, 2*Math.PI/3, -2*Math.PI/3);
  ctx.moveTo(slotXs[4] + slotW/2 + slotW*Math.cos(-Math.PI/3), baseline - slotW*Math.sin(Math.PI/3))
  ctx.arc(slotXs[4] + slotW/2, baseline, slotW, -Math.PI/3, Math.PI/3);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(dash1, baseline);
  ctx.lineTo(dash1 + slotW/2, baseline);
  ctx.moveTo(dash2, baseline);
  ctx.lineTo(dash2 + slotW/2, baseline);
  ctx.moveTo(dash3, baseline);
  ctx.lineTo(dash3 + slotW/2, baseline);
  ctx.stroke();
}

//cursor tracking
document.addEventListener("mousemove", cursorPush);
const pushRadius = 100;
let cursorX;
let cursorY;

let cursorMoving = false;
let cursorTimeout;

function cursorStopped() {
  cursorMoving = false;
}
  
function cursorPush(cursor) {
  clearTimeout(cursorTimeout);
  cursorTimeout = setTimeout(cursorStopped, 300);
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

//cursor click push ability
document.addEventListener("click", bigPush);
const bigPushRadius = 200;

let clicked = false;
let clickTimeout;

let slottableTimeout;
let boostTimeout;

function bigPush(click) {
  clearTimeout(clickTimeout);
  clicked = true;
  clickTimeout = setTimeout(clickDone, 100);

  for (const digit of digits){
    boostTimeout = setTimeout(boostDone, 500, digit);
    const dx = digit.x - click.clientX;
    const dy = digit.y - click.clientY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let clickAngle = Math.atan2(digit.x - click.clientX, digit.y - click.clientY) //finds angle between cursor and block with respect to the horizontal

    if (distance < bigPushRadius){
      clearTimeout(boostTimeout);
      digit.boost = true;
      digit.slotted = false;
      
      slottableTimeout = setTimeout(slottableOn, 100, digit);
      
      if (digit.dX == 0) {
        digit.x += Math.sin(clickAngle) * digitW/2;
        digit.dX = forceMultiplier * 10*Math.sin(clickAngle);
      } else digit.dX += forceMultiplier * 10*Math.sin(clickAngle);
  
      if (digit.dY == 0) {
        digit.y += Math.cos(clickAngle) * digitH/2;
        digit.dY = forceMultiplier * 10*Math.cos(clickAngle);
      } else digit.dY += forceMultiplier * 10*Math.cos(clickAngle);

      for (const slot of slots){
        if (digit.index == slot.storedDigit) {
          digit.slottable = false;
          slot.storedDigit = 100;
          slot.isOpen = true;
        }
      }
    }
  }
}

function clickDone() {
  clicked = false;
}

function slottableOn(digit) {
  digit.slottable = true;
}

function boostDone(digit) {
  digit.boost = false;
}

function clickAnim() {
  if (clicked && border) {
    ctx.strokeStyle = "#ff99d6";
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, bigPushRadius, 0, 2*Math.PI);
    ctx.stroke();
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
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#67f5d2";
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, pushRadius, 0, 2*Math.PI);
    ctx.stroke();
  }
}

//submit button stuff
let phoneNumber = [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];

const submit = document.getElementById("submit");
submit.addEventListener("click", submitHandler);

function submitHandler() { //0-(000)-000-0000
  let numberStr = "";
  // counter = 0;
  for (const digit of phoneNumber) {
    if (digit < 0) {
      alert(`Invalid Phone Number\nDo Better : (`);
      for (let i = digits.length; i >= 0; i--) digits.pop(i); //clear input and screen
      for (const slot of slots) {slot.isOpen = true; slot.storedDigit = 100;}
      phoneNumber = [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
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

  alert(`Phone Number: ${numberStr}\nThank you for giving us your data!`);
  for (let i = digits.length; i >= 0; i--) digits.pop(i); //clear input and screen
  for (const slot of slots) {slot.isOpen = true; slot.storedDigit = 100;}
  phoneNumber = [-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
}

//loops the canvas and runs proper functions to run interaction
function loop() {
  ctx.fillStyle = colorBackground;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#cff6ff";
  ctx.lineWidth = 4;

  drawPunctuation();

  for (const slot of slots) {
    slot.draw();
  }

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