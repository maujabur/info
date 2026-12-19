// Banner animado (sketch "maujabur_site", trazido de editor.p5js.org/maujabur).
// O canvas ocupa a janela do iframe inteira.
function setup() {
  createCanvas(windowWidth, windowHeight);
  boid_setup();
}

function draw() {
  boid_draw();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
