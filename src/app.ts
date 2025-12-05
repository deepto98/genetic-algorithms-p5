import p5 from "p5";
import { Dot } from "./Dot";

// The sketch function defines the p5 scope (p)
const sketch = (p: p5) => {
  let dot: Dot;

  p.setup = () => {
    // Create a canvas for the simulation
    p.createCanvas(800, 600);
    
    // Create a new Dot, passing the p5 instance
    dot = new Dot(p);
  };

  p.draw = () => {
    // Clear background
    p.background(220);
    
    // Update physics and draw
    dot.update();
    dot.show();
  };
};

// Initialize the p5 instance with the sketch
new p5(sketch);