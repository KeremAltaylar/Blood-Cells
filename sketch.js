var inc = fxrandRange(1, 5, 0.1);
var scl = fxrandRange(70, 150, 1);
var magv = fxrandRange(0.5, 10, 0.1);
var cols, rows;
var fr;
var zoff = 0;
var particles = [];
var flowfield;
var magv;
var cr = fxrandRange(175, 255, 1);
var cg = fxrandRange(10, 25, 1);
var cb = fxrandRange(10, 60, 1);
var indexk = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  cols = floor(windowWidth / scl);
  rows = floor(windowHeight / scl);
  fr = createP("");
  flowfield = new Array(cols * rows);
  for (var i = 0; i < 1000; i++) {
    particles[i] = new Particle(cr, cg, cb, fxrand() * i, fxrand() * i);
  }
  background(255);
}

function draw() {
  if (indexk > 600) {
    noLoop();
  }
  var yoff = 0;
  for (var y = 0; y < rows; y++) {
    var xoff = 0;
    for (var x = 0; x < cols; x++) {
      var index = x + y * cols;
      var angle = fxrand() * xoff;
      var v = p5.Vector.fromAngle(angle);
      v.setMag(magv);
      flowfield[index] = v;
      xoff += inc;
    }
    yoff += inc;
    zoff += 0.0008;
  }
  for (var i = 0; i < particles.length; i++) {
    particles[i].follow(flowfield);
    particles[i].update();
    particles[i].edges();
    particles[i].show();
  }
  push();
  rectMode(RADIUS);
  fill(255, 1 * sin(millis() * 1000));
  noStroke();
  rect(
    windowWidth / 2,
    windowHeight / 2,
    windowWidth / 2 - 30,
    windowHeight / 2 - 30
  );
  pop();
  indexk = indexk + 1;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  cols = floor(windowWidth / scl);
  rows = floor(windowHeight / scl);
  flowfield = new Array(cols * rows);
  for (var i = 0; i < 1000; i++) {
    particles[i] = new Particle(
      cr,
      cg,
      cb,
      fxrand() * windowWidth,
      fxrand() * windowHeight
    );
  }
  push();
  noStroke();
  background(255);
  rectMode(RADIUS);
  fill(255);
  rect(
    windowWidth / 2,
    windowHeight / 2,
    windowWidth / 2 - 30,
    windowHeight / 2 - 30
  );
  rectMode(RADIUS);
  fill(255, 1 * sin(millis() * 1000));
  noStroke();
  rect(
    windowWidth / 2,
    windowHeight / 2,
    windowWidth / 2 - 30,
    windowHeight / 2 - 30
  );
  pop();
  indexk = 0;
  loop();
}

function mousePressed() {
  cols = floor(windowWidth / scl);
  rows = floor(windowHeight / scl);
  flowfield = new Array(cols * rows);
  for (var i = 0; i < 1000; i++) {
    particles[i] = new Particle(
      cr,
      cg,
      cb,
      fxrand() * windowWidth,
      fxrand() * windowHeight
    );
  }
  background(255);
  indexk = 0;
  loop();
}

function fxrandRange(min, max, step) {
  var value = Math.round((fxrand() * (max - min)) / step);
  return value * step + min;
}

window.$fxhashFeatures = {
  "Red Value": cr,
  "Green Value": cg,
  "Flow Magnitude": magv,
  "Blue Value": cb,
  "Flow Increase": inc,
  "Cell Scale": scl,
};
