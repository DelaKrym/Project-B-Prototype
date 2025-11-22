
let scrollY = 0;
let img = [];
let sceneImg = [];
let scene0 = false;
let scene1 = false;
let scene2 = false;
let scene3 = false;
let scene4 = false;
let scene5 = false;
let scene6 = false;
let scene7 = false;
let scene8 = false;
let scene9 = false;

function preload() {
  img.push(loadImage("Assets/Forest.png"));
  img.push(loadImage("Assets/River.jpeg"));
  img.push(loadImage("Assets/Happy-Community.jpg"));
  img.push(loadImage("Assets/Happy-Kids.jpeg"));
  img.push(loadImage("Assets/Hunger.webp"));
  img.push(loadImage("Assets/Kids.jpg"));
  img.push(loadImage("Assets/Miner.jpg"));
  img.push(loadImage("Assets/Negotiation.jpg"));
  img.push(loadImage("Assets/White-background.jpg"));
  img.push(loadImage("Assets/Destroyed-Land.avif"));
}
function setup() {
  let canvas = createCanvas(WindowWidth, windowHeight);
  canvas.parent('p5-canvas-container');

  // sceneImg.push(new sceneImage(img[0], 50, 100, 300, 300));
  // sceneImg.push(new sceneImage(img[1], 50, 500, 300, 300));
  // sceneImg.push(new sceneImage(img[2], 50, 900, 300, 300));

  textSize(32);
  textAlign(CENTER, CENTER);
}

function draw() {
  background("white");

  // this is a number between 0 and 1
  // let scrollY =
  //   window.scrollY /
  // (document.documentElement.scrollHeight - window.innerHeight);
  let scrollY = window.scrollY;
  if (keyIsPressed && key == "w") {
    window.scrollY--;
  }
  if (keyIsPressed && key == "s") {
    window.scrollY++;
  }

  // let scrollY =
  //     window.scrollY;

  for (let s of sceneImg) {
    s.display(scrollY);
  }
  updateScene(scrollY);

  if (scrollY > 0 && scrollY < 50) {
    text("WELCOME TO 2070...", width / 2, 50);
  }
  // window.scrollY is a pixel value
  // rect(1000 - window.scrollY, 50, 50, 50);

  // image(img[0], 0 - bgX, 100, 200, 500);4
  // image(img[1], 300 - bgX, 100, 200, 200);
}

class sceneImage {
  constructor(img, x, y, w, h) {
    this.img = img;
    // this.scroll = scroll;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.speed = 2;
  }
  display(scrollY) {
    image(this.img, this.x, this.y - scrollY * this.speed, this.w, this.h);
  }
}
function updateScene(scrollY) {
  filter(GRAY, 5);
  if (scrollY > 0 && scrollY < 300 && !scene0) {
    sceneImg.push(new sceneImage(img[0], 50, 100, 400, 300));

    scene0 = true;
  } else if (scrollY > 200 && scrollY < 500 && !scene1) {
    sceneImg.push(new sceneImage(img[1], 50, 500, 400, 300));

    // console.log("sceneImg.push(new sceneImage(img[1], 50, 500, 300, 300));")
    scene1 = true;
  } else if (scrollY > 400 && scrollY < 700 && !scene2) {
    sceneImg.push(new sceneImage(img[2], 50, 900, 400, 300));

    scene2 = true;
  } else if (scrollY > 600 && scrollY < 900 && !scene3) {
    sceneImg.push(new sceneImage(img[3], 50, 1300, 400, 300));

    scene3 = true;
  } else if (scrollY > 800 && scrollY < 1100 && !scene4) {
    sceneImg.push(new sceneImage(img[4], 50, 1700, 400, 300));

    scene4 = true;
  } else if (scrollY > 1000 && scrollY < 1300 && !scene5) {
    sceneImg.push(new sceneImage(img[5], 50, 2100, 400, 300));

    scene5 = true;
  } else if (scrollY > 1200 && scrollY < 1500 && !scene6) {
    sceneImg.push(new sceneImage(img[6], 50, 2500, 400, 300));

    scene6 = true;
  } else if (scrollY > 1400 && scrollY < 1700 && !scene7) {
    sceneImg.push(new sceneImage(img[7], 50, 2900, 400, 300));

    scene7 = true;
  } else if (scrollY > 1600 && scrollY < 1900 && !scene8) {
    sceneImg.push(new sceneImage(img[8], 50, 3300, 400, 300));

    scene8 = true;
  } else if (scrollY > 1800 && scrollY < 2100 && !scene9) {
    sceneImg.push(new sceneImage(img[9], 50, 3700, 400, 300));

    scene9 = true;
  }
}
