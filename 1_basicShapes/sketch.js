/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * Basic Shapes Example
*/

function setup() {
    // set canvas to 720 pixels wide and 400 pixels high
    createCanvas(500, 700);
}

function draw() {
    // set background colour
    background(65,34,52);
    // no outline on shape
    noStroke();

    // colour fill w/ rgb values: (r-value, g-value, b-value, opacity)
    fill(158, 183, 229,255);
    quad(189, 700, 216, 700, 216, 360, 500, 360);
    // coordinates position (x1, y1, x2, y2, x3, y3)
    fill(255, 191, 183,255);
    triangle(30, 700, 300, 700, 81, 70);
    fill(200, 40, 200,255);
    // coordinates position (x, y, width, height)
    rect(0,300,63,80);
    
    fill(163, 177, 138, 255);
    
    // same as triangle
    quad(189, 18, 216, 18, 216, 360, 144, 360);

    // coordinates position (x, y, width, height)
    ellipse(60, 50, 72, 72);

    // same as ellipse + (start of sector*, end of sector*) *in radians, drawn anticlockwise
    arc(400, 200, 80, 80, 0, HALF_PI);
    
    
} 