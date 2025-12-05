import P5 from 'p5';
// import "p5/lib/addons/p5.sound";	// Include if needed

// Creating the sketch itself
const sketch = (p5: P5) => {
  // The sketch setup method
  p5.setup = () => {
    // Creating and positioning the canvas
    const canvas = p5.createCanvas(500, 200);
    canvas.parent('app');

    // Configuring the canvas
  };

  // The sketch draw method
  p5.draw = () => {
    p5.background(220);

    // DEMO: Let the circle instances draw themselves
  };
};

new P5(sketch);
