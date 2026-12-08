//This code was built off of what we did in ICA13: Balls! and heavily adjusted for this project

//To Do List:
//Upgrade Collision between digits ✓
//Add collision to UI elements ✓
//Add collision to slotted digits ✓
//Require big push to remove slotted digits ✓
//Implement "slottable" behavior ✓
//Add color change to slotted digits ✓
//Finalize look and colors ✓
//Upgrade big push animation ✓

//Potentially add charging to big push
//Potentially allow pushing ui elements
//Potentially add stars to background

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

//some constants for digit block measurements
let digitW = 25; //width
let digitH = 40; //height

//other constants that need to change w/ media query
let slotBorder = 4;
let blockBorder = 1.5;
let fontSize = 30;
let pushRadius = 100;
let bigPushRadius = 200;

//UI Positions and sizes, top left corner of element
let label1Pos = [5/100 * width, 6/100 * height];
let label1Size = [22.75/100 * width, 3.5/100 * height];

let label2Pos = [5/100 * width, 12.5/100 * height];
let label2Size = [14.25/100 * width, 3.5/100 * height];

let submitPos = [90/100 * width, 5.5/100 * height];
let submitSize = [5/100 * width, 7/100 * height];

let togglePos = [84/100 * width, 90/100 * height];
let toggleSize = [11/100 * width, 7/100 * height];

let spawnPos = [5/100 * width, 90/100 * height];
let spawnSize = [10/100 * width, 7/100 * height];

//js media query equivalent
if (window.innerWidth <= 400) {
  digitW = 15;
  digitH = 24;

  slotBorder = 2;
  blockBorder = 1;
  fontSize = 20;
  pushRadius = 50;
  bigPushRadius = 100;

  label1Pos = [21/100 * width, 5.5/100 * height];
  label1Size = [59.5/100 * width, 3.5/100 * height];

  label2Pos = [30/100 * width, 10/100 * height];
  label2Size = [37.5/100 * width, 3.5/100 * height];

  submitPos = [40/100 * width, 90/100 * height];
  submitSize = [20/100 * width, 7/100 * height];

  togglePos = [62/100 * width, 90/100 * height];
  toggleSize = [33/100 * width, 7/100 * height];

  spawnPos = [5/100 * width, 90/100 * height];
  spawnSize = [33/100 * width, 7/100 * height];
}

class UI {
  constructor(name, x, y, w, h) {
    this.name = name, this.x = x, this.y = y, this.w = w, this.h = h
  }
}

let elementsUI = [];
elementsUI.push(new UI ("label1", label1Pos[0], label1Pos[1], label1Size[0], label1Size[1]));
elementsUI.push(new UI ("label2", label2Pos[0], label2Pos[1], label2Size[0], label2Size[1]));
elementsUI.push(new UI ("submit", submitPos[0], submitPos[1], submitSize[0], submitSize[1]));
elementsUI.push(new UI ("toggle", togglePos[0], togglePos[1], toggleSize[0], toggleSize[1]));
elementsUI.push(new UI ("spawn", spawnPos[0], spawnPos[1], spawnSize[0], spawnSize[1]));

function drawUIGuides() {
  if (border) {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const e of elementsUI) {
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.w, e.y);
      ctx.lineTo(e.x + e.w, e.y + e.h);
      ctx.lineTo(e.x, e.y + e.h);
      ctx.closePath();
    }
    ctx.stroke();
  }
}

// function to generate random number
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// class to define digit block
class Digit {
  constructor(x, y, dX, dY, angle, pushMag, pushState, boost, boostTimeout, slotted, slottable, digit, index) {
    this.x = x; //random initial position
    this.y = y;

    this.dX = dX; //velocities, spawn at 0
    this.dY = dY;
    this.angle = angle; //direction block is being pushed, convention to start at 0
    this.pushMag = pushMag //magnitude of cursor force

    this.pushState = pushState; //boolean to track if block is currently within cursor push radius
    this.boost = boost;
    this.boostTimeout = boostTimeout;

    this.slotted = slotted; //boolean to track if block has been pushed into a slot of the phone number
    this.slottable = slottable; //boolean that turns false temporarily after leaving a slot

    this.digit = digit; //random integer 0-9 to be displayed on block
    this.index = index;
  }

  //draws the digit block onto the canvas
  draw() {
    if (this.slotted) {
      ctx.lineWidth = blockBorder;
      ctx.strokeStyle = `${colorPrimary})`;
      ctx.fillStyle = `${colorAccent})`;
    } else if (this.boost){
      for (let i = 6; i >= 0; i--) {
        ctx.lineWidth = 2 * blockBorder;
        ctx.strokeStyle = `${colorAccent} / ${100/5*(6 - i)}%)`;
        ctx.fillStyle =  `${colorSecondary} / ${100/5*(6 - i)}%)`;
        ctx.beginPath();
        ctx.moveTo(this.x - (i*this.dX) - ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) - ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) + ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) - ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) + ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) + ((digitH/2)*((9/10)**i)));
        ctx.lineTo(this.x - (i*this.dX) - ((digitW/2)*((9/10)**i)), this.y - (i*this.dY) + ((digitH/2)*((9/10)**i)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else {
      ctx.lineWidth = blockBorder;
      ctx.strokeStyle = `${colorHighlight})`;
      ctx.fillStyle = `${colorSecondary})`;
    }

    ctx.beginPath();
    ctx.moveTo(this.x - digitW/2, this.y - digitH/2); //go to top left corner, center is (x,y)
    ctx.lineTo(this.x + digitW/2, this.y - digitH/2); //top side (draw line from top left to top right)
    ctx.lineTo(this.x + digitW/2, this.y + digitH/2); //right side (draw line from top right to bottom right)
    ctx.lineTo(this.x - digitW/2, this.y + digitH/2); //bottom side (draw line from bottom right to bottom left)
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    //draw number on block
    ctx.font = `${fontSize}px monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.textRendering = "optimizeLegibility";
    ctx.fillStyle = `${colorNeutral})`;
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

    //collision calculations, this one is for UI elements, but a near identical snippet is also used for collision between blocks and when blocks are slotted
    for (const e of elementsUI) {
      //checks in order: block right side hits e left side -> was just to the left of it -> isn't above it -> isn't below it
      if ((this.x + digitW/2 >= e.x) && (this.x - this.dX < e.x) && (this.y + digitH/2 >= e.y) && (this.y - digitH/2 <= e.y + e.h)) {
        this.x -= digitW/8;
        this.dX = -this.dX;
      }
      //checks in order: block left side hits e right side -> was just to the right of it -> isn't above it -> isn't below it
      if ((this.x - digitW/2 <= e.x + e.w) && (this.x - this.dX > e.x + e.w) && (this.y + digitH/2 >= e.y) && (this.y - digitH/2 <= e.y + e.h)) {
        this.x += digitW/8;
        this.dX = -this.dX;
      }
      //checks in order: block bottom hits e top -> was just above of it -> isn't left of it -> isn't right of it
      if ((this.y + digitH/2 >= e.y) && (this.y - this.dY < e.y) && (this.x + digitW/2 >= e.x) && (this.x - digitW/2 <= e.x + e.w)) {
        this.y -= digitW/8;
        this.dY = -this.dY;
      }
      //checks in order: block top hits e bottom -> was just below it -> isn't left of it -> isn't right of it
      if ((this.y - digitH/2 <= e.y + e.h) && (this.y - this.dY > e.y + e.h) && (this.x + digitW/2 >= e.x) && (this.x - digitW/2 <= e.x + e.w)) {
        this.y += digitW/8;
        this.dY = -this.dY;
      }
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
    // console.log(digits[0].slottable);
    for (const slot of slots) {
      if (slot.isOpen && this.slottable) { //slot block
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
      } else if (!slot.isOpen && !this.slotted) { //bounce block off
        //checks in order: block right side hits slot left side -> was just to the left of it -> isn't above it -> isn't below it
        if ((this.x + digitW/2 >= slot.x - digitW/2) && (this.x - this.dX < slot.x - digitW/2) && (this.y + digitH/2 >= baseline - digitH/2) && (this.y - digitH/2 <= baseline + digitW/2)) {
          this.x -= digitW/8;
          this.dX = -this.dX;
        }
        //checks in order: block left side hits slot right side -> was just to the right of it -> isn't above it -> isn't below it
        if ((this.x - digitW/2 <= slot.x + digitW/2) && (this.x - this.dX > slot.x + digitW/2) && (this.y + digitH/2 >= baseline - digitH/2) && (this.y - digitH/2 <= baseline + digitW/2)) {
          this.x += digitW/8;
          this.dX = -this.dX;
        }
        //checks in order: block bottom hits slot top -> was just above of it -> isn't left of it -> isn't right of it
        if ((this.y + digitH/2 >= baseline - digitH/2) && (this.y - this.dY < baseline - digitH/2) && (this.x + digitW/2 >= slot.x - digitW/2) && (this.x - digitW/2 <= slot.x + digitW/2)) {
          this.y -= digitW/8;
          this.dY = -this.dY;
        }
        //checks in order: block top hits slot bottom -> was just below it -> isn't left it -> isn't below it
        if ((this.y - digitH/2 <= baseline + digitH/2) && (this.y - this.dY > baseline + digitH/2) && (this.x + digitW/2 >= slot.x - digitW/2) && (this.x - digitW/2 <= slot.x + digitW/2)) {
          this.y += digitW/8;
          this.dY = -this.dY;
        }
      } else if (!slot.isOpen && slot.storedDigit == this.index){ //make sure block stays in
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
        //checks in order: this right side hits digit left side -> was just to the left of it -> isn't above it -> isn't below it
        if ((this.x + digitW/2 >= digit.x - digitW/2) && (this.x - this.dX < digit.x - digitW/2) && (this.y + digitH/2 >= digit.y - digitH/2) && (this.y - digitH/2 <= digit.y + digitH/2)) {
          this.x -= digitW/8;
          const tempDX = this.dX;
          this.dX = digit.dX;
          digit.dX = tempDX;
          const tempDY = this.dY;
          this.dY = digit.dY;
          digit.dY = tempDY;
        }
        //checks in order: this left side hits digit right side -> was just to the right of it -> isn't above it -> isn't below it
        if ((this.x - digitW/2 <= digit.x + digitW/2) && (this.x - this.dX > digit.x + digitW/2) && (this.y + digitH/2 >= digit.y - digitH/2) && (this.y - digitH/2 <= digit.y + digitH/2)) {
          this.x += digitW/8;
          const tempDX = this.dX;
          this.dX = digit.dX;
          digit.dX = tempDX;
          const tempDY = this.dY;
          this.dY = digit.dY;
          digit.dY = tempDY;
        }
        //checks in order: this bottom hits digit top -> was just above of it -> isn't left of it -> isn't right of it
        if ((this.y + digitH/2 >= digit.y - digitH/2) && (this.y - this.dY < digit.y - digitH/2) && (this.x + digitW/2 >= digit.x - digitW/2) && (this.x - digitW/2 <= digit.x + digitW/2)) {
          this.y -= digitW/8;
          const tempDY = this.dY;
          this.dY = digit.dY;
          digit.dY = tempDY;
          const tempDX = this.dX;
          this.dX = digit.dX;
          digit.dX = tempDX;
        }
        //checks in order: this top hits digit bottom -> was just below it -> isn't left of it -> isn't right of it
        if ((this.y - digitH/2 <= digit.y + digitH/2) && (this.y - this.dY > digit.y + digitH/2) && (this.x + digitW/2 >= digit.x - digitW/2) && (this.x - digitW/2 <= digit.x + digitW/2)) {
          this.y += digitW/8;
          const tempDY = this.dY;
          this.dY = digit.dY;
          digit.dY = tempDY;
          const tempDX = this.dX;
          this.dX = digit.dX;
          digit.dX = tempDX;
        }

        //checks if blocks are on top of eachother, pushes them apart if so. Mainly for spawning new blocks
        if ((this.x + digitW/2 >= digit.x - digitW/2) && (this.x - digitW/2 <= digit.x + digitW/2) && (this.y + digitH/2 >= digit.y - digitH/2) && (this.y - digitH/2 <= digit.y + digitH/2)) {
          this.x += digitW/4 * Math.cos(Math.atan2(digit.x - this.x, digit.y - this.y));
          this.y += digitH/4 * Math.sin(Math.atan2(digit.x - this.x, digit.y - this.y));

          this.dX += 0.1 * Math.cos(Math.atan2(digit.x - this.x, digit.y - this.y));
          this.dY += 0.1 * Math.sin(Math.atan2(digit.x - this.x, digit.y - this.y));
          
          digit.x += digitW/4 * -Math.cos(Math.atan2(digit.x - this.x, digit.y - this.y));
          digit.y += digitH/4 * -Math.sin(Math.atan2(digit.x - this.x, digit.y - this.y));

          digit.dX += 0.1 * -Math.cos(Math.atan2(digit.x - this.x, digit.y - this.y));
          digit.dY += 0.1 * -Math.sin(Math.atan2(digit.x - this.x, digit.y - this.y));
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
    setTimeout(boostDone, 1500, this),
    false, //slotted
    true, //slottable
    random(0,9), //digit
    digitCount //index
  );

  digits.push(digit);
  digitCount++;
}

const baseline = height/2;
const start = width/2 - 11.33*digitW;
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
    ctx.fillStyle = `${colorNeutral})`;
    ctx.strokeStyle = `${colorPrimary})`;
    ctx.lineWidth = slotBorder;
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
  ctx.strokeStyle = `${colorPrimary})`;
  ctx.lineWidth = slotBorder;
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

function cursorBorder() {
  if (border) {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `${colorSecondary})`;
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, pushRadius, 0, 2*Math.PI);
    ctx.stroke();
  }
}

//cursor click push ability
document.addEventListener("click", bigPush);

let clicked = false;
let timeClicked;
let clickTimeout;
const clickAnimLength = 100;

let slottableTimeout;

function bigPush(click) {
  clearTimeout(clickTimeout);
  clicked = true;
  clickTimeout = setTimeout(clickDone, clickAnimLength);
  timeClicked = Date.now();

  setTimeout(() => {
    for (const digit of digits){
      const dx = digit.x - click.clientX;
      const dy = digit.y - click.clientY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      let clickAngle = Math.atan2(digit.x - click.clientX, digit.y - click.clientY) //finds angle between cursor and block with respect to the horizontal

      if (distance < bigPushRadius){
        clearTimeout(digit.boostTimeout);
        digit.boost = true;
        digit.boostTimeout = setTimeout(boostDone, 1500, digit);
        digit.slotted = false;
        
        slottableTimeout = setTimeout(slottableOn, 50, digit);
        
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
  });
}

function clickDone() {clicked = false;}
function slottableOn(digit) {digit.slottable = true;}
function boostDone(digit) {digit.boost = false;}

function clickAnim() {
  if (clicked && border) {
    ctx.strokeStyle = `${colorAccent})`;
    // for (let i = 0; i <= clickAnimLength; i++) {
    //   ctx.beginPath();
    //   ctx.arc(cursorX, cursorY, bigPushRadius/Math.sqrt(i), 0, 2*Math.PI);
    //   ctx.stroke();
    // }
    if (Date.now() - timeClicked > 0) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, bigPushRadius/6, 0, 2*Math.PI);
      ctx.stroke();
    }
    if (Date.now() - timeClicked > clickAnimLength/6) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, 2*bigPushRadius/6, 0, 2*Math.PI);
      ctx.stroke();
    } 
    if (Date.now() - timeClicked > 2*clickAnimLength/6) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, 3*bigPushRadius/6, 0, 2*Math.PI);
      ctx.stroke();
    }
    if (Date.now() - timeClicked > 3*clickAnimLength/6) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, 4*bigPushRadius/6, 0, 2*Math.PI);
      ctx.stroke();
    }
    if (Date.now() - timeClicked > 4*clickAnimLength/6) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, 5*bigPushRadius/6, 0, 2*Math.PI);
      ctx.stroke();
    } 
    if (Date.now() - timeClicked > 5*clickAnimLength/6) {
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, bigPushRadius, 0, 2*Math.PI);
      ctx.stroke();
    }
  }
}

//toggle button for hitboxes
const toggle = document.getElementById("toggle");
toggle.addEventListener("click", borderToggle);

let border = false;
function borderToggle(){
  if (border) {
    border = false;
    toggle.innerText = "Hitboxes: Off"
  } else {
    border = true; 
    toggle.innerText = "Hitboxes: On";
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

  drawUIGuides();

  requestAnimationFrame(loop);
}

loop();