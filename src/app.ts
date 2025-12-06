import p5 from "p5";
import { Dot } from "./Dot";
import { Population } from "./Population";
import { Goal } from "./Goal";

// The sketch function defines the p5 scope (p)
const sketch = (p: p5) => {
  let population: Population;
  let goal: Goal;

  p.setup = () => {
    // Create a canvas for the simulation
    p.createCanvas(800, 800);

    // Create a new Dot, passing the p5 instance
    population = new Population(p, 100);
    goal = new Goal(p, 400, 10);
  };

  p.draw = () => {
    // Clear background
    p.background(220);

    goal.show();
    // Update physics and draw
    population.update();
    population.show();
  };
};

// Initialize the p5 instance with the sketch
new p5(sketch);