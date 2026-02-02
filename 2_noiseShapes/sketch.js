/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * Noise Shapes Example
 */

function setup() {
  createCanvas(512, 512);
  frameRate(60);
  noFill(30);
  stroke(255);
}

function draw() {
  background(50);

  // uncomment the code to try the different examples
  // comment it again before running the next one

  // ex. 1 - square
  for (var i = 0; i < 2000; i++) {
    var x = random(200, width-200);
    var y = random(200, height -200);
    point(x,y);
  }

  // ex. 2 - vertical line
  //for (var i = 0; i < 2000; i++) {
  //  var x = random(width/2 - 20, width/2 + 20);
  //  var y = random(0,height);
  //  point(x,y);
  //}

  // ex. 3 - horizontal line
  //for (var i = 0; i < 2000; i++) {
  //  var x = random(0,width);
  //  var y = random(height/2 - 20, height/2 + 20);
  //  point(x,y);
  //}

  // ex. 4 - circle
  //translate(width / 2, height / 2);
  //for (var i = 0; i < 2000; i++) {
  //  var dist = (random(-1.0, 1.0) * width) / 2.5;
  //  var angle = random(0, PI * 2);
  //  var p = createVector(cos(angle), sin(angle));
  //  p.mult(dist);
  //  point(p.x, p.y);
  //}

  // ex. 5 - wave
  //translate(0, height / 2);
  //var amp = 20;
  //for (var i = 0; i < 2000; i++) {
  //  var x = random(0, width);
  //  var y = cos((x / width) * PI * 6) * amp;
  //  y += random(-15, 15);
  //  point(x, y);
  //}

  // explore:
  // can you adapt and animate these shapes
  // what other shapes can you draw
}
