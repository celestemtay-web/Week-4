/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * Cellular Automation (Wolfram Elementary)
 */

var BLUE, RED;
var initialRule = 90;
var ruleset, rulesDiv;

var grid = [],
 next = [],
 resolution = 5,
 nx,
 ny,
 y = 0;

function setup() {
 createCanvas(windowWidth, windowHeight);

 rulesDiv = document.createElement("h3");
 rulesDiv.style.position = "absolute";
 rulesDiv.style.bottom = 0;
 rulesDiv.style.left = 0;
 rulesDiv.style.margin = 0;
 rulesDiv.style.padding = "10px";
 rulesDiv.style.background = "#0047AB";
 rulesDiv.style.opacity = 0.8;
 rulesDiv.style.color = "#FB3550";
 rulesDiv.style.fontFamily = "sans-serif";
 document.body.appendChild(rulesDiv);

 BLUE = color("#0047AB");
 RED = color("#FB3550");

 fill(RED);
 stroke(BLUE);
 background(BLUE);

 initialize(initialRule);
}

function initialize(_rule) {
 var rule = _rule || ~~random(256);
 ruleset = getRuleset(rule);
 rulesDiv.innerText = "Rule: " + rule + " - Ruleset: " + ruleset.join(" ");

 nx = ceil(width / resolution);
 ny = ceil(height / resolution);

 grid = new Array(nx);
 next = new Array(nx);
 for (var x = 0; x < nx; x++) {
  grid[x] = 0;
  grid[x] = random(1) < 0.02 ? 0 : 1;
 }
 grid[floor(nx / 2)] = 1;

 background(BLUE);
 y = -1;
}

function draw() {
 y = ++y % ny;
 for (var i = 0; i < nx; i++) {
  fill(grid[i] == 1 ? RED : BLUE);
  rect(i * resolution, y * resolution, resolution, resolution);
  next[i] = applyRules(i > 0 ? grid[i - 1] : 0, grid[i], i < nx - 1 ? grid[i + 1] : 0);
 }
 grid = next.slice();
 if (y == ny - 1) initialize();
}

function getRuleset(r) {
 // convert to binary
 var s = parseInt(r, 10).toString(2);
 // make sure it's 8 bits
 while (s.length < 8) {
  s = "" + 0 + s;
 }
 return Array.prototype.map.call(s, (c) => parseInt(c));
}

function applyRules(a, b, c) {
 var s = "" + a + b + c; // convert a, b, c to string ie '101';
 var n = parseInt(s, 2); // parse string with base 2
 return ruleset[n];
}

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
 initialize();
}

function mousePressed() {
 initialize();
}
