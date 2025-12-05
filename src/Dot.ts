import p5 from 'p5';
import { Brain } from './Brain';

export class Dot {
  p: p5;
  position: p5.Vector;
  velocity: p5.Vector;
  acceleration: p5.Vector;
  brain: Brain;

  constructor(p: p5) {
    this.p = p;
    this.brain = new Brain(p, 400);
    this.position = p.createVector(p.width / 2, p.height / 2);
    this.velocity = p.createVector(0, 0);
    this.acceleration = p.createVector(0, 0);
  }

  show(): void {
    this.p.fill(0);
    this.p.ellipse(this.position.x, this.position.y, 4, 4);
  }

  move(): void {

    //Set acceleration of dot to next element of directions array 
    if (this.brain.directions.length > this.brain.step) {
      this.acceleration = this.brain.directions[this.brain.step];
      this.brain.step++;

    }
    this.velocity.add(this.acceleration);
    this.velocity.limit(5);
    this.position.add(this.velocity);
  }
}