import p5 from "p5";
import { Dot } from "./Dot";
import { Population } from "./Population";

// The sketch function defines the p5 scope (p)
const sketch = (p: p5) => {
  let population: Population;

  p.setup = () => {
    // Create a canvas for the simulation
    p.createCanvas(800, 800);

    // Create a new Dot, passing the p5 instance
    population = new Population(p, 100);
  };

  p.draw = () => {
    // Clear background
    p.background(220);

    // Update physics and draw
    population.update();
    population.show();
  };
};

// Initialize the p5 instance with the sketch
new p5(sketch);