/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * Biased Noise Example
 */

function setup() {
  createCanvas(256, 256);
  frameRate(60);
  stroke(255);
  noFill();
}

function draw() {
  background(0);
  
  // uncomment the code to try the different examples
  // comment it again before running the next one

  // ex. 1 - even distribution of random points
  for (var i = 0; i < 5000; i++) {
    var x = random(0, width);
    var y = random(0, height);
    point(x, y);
  }

  // ex. 2 - bias towards the left
  //for (var i = 0; i < 5000; i++) {
  //  var x = min(random(0, width), random(0, width));
  //  var y = random(0, height);
  //  point(x, y);
  //}

  // ex. 3 - bias towards bottom left corner
  //for (var i = 0; i < 5000; i++) {
  //  var x = min(random(0, width), random(0, width));
  //  var y = max(random(0, height), random(0, height));
  //  point(x, y);
  //}

  // ex. 4 - create more extreme effects
  //for (var i = 0; i < 5000; i++) {
  //  var x = getMinBiasRand(0, width, 5);
  //  var y = getMaxBiasRand(0, height, 5);
  //  point(x, y);
  //}
}

function getMinBiasRand(_min, _max, iters) {
  var r = _max;
  for (var i = 0; i < iters; i++) {
    r = min(r, random(_min, _max));
  }
  return r;
}

function getMaxBiasRand(_min, _max, iters) {
  var r = _min;
  for (var i = 0; i < iters; i++) {
    r = max(r, random(_min, _max));
  }
  return r;
}

// explore:
// combine this approach with your shape drawing to create shapes with fuzzy edges
// try layering shapes together and varying parameters to animate them
