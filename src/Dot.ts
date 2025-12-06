import p5 from 'p5';
import { Brain } from './Brain';
import { Goal } from './Goal';

export class Dot {
  p: p5;
  position: p5.Vector;
  velocity: p5.Vector;
  acceleration: p5.Vector;
  brain: Brain;
  isDead: boolean;
  fitness: number = 0;

  constructor(p: p5) {
    this.p = p;
    this.brain = new Brain(p, 400);
    this.position = p.createVector(p.width / 2, p.height - 10); //dots start from bottom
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
    } else {
      // kill dot when it runs out of directions to follow 
      this.isDead = true;
    }

    this.velocity.add(this.acceleration);
    this.velocity.limit(5);
    this.position.add(this.velocity);
  }

  update(): void {
    //Check if live
    if (!this.isDead) {
      // kill dot if outside window
      this.move();
      if (this.position.x < 2 || this.position.y < 2 || this.position.x > this.p.width - 2 || this.position.y > this.p.height - 2) {
        this.isDead = true;
      }
    }
  }

  calculateFitness(goal: Goal): void {
    // Dots closer to goal have higher fitness
    const distanceFromGoal = this.p.dist(this.position.x, this.position.y, goal.position.x, goal.position.y)
    this.fitness = 1 / (distanceFromGoal * distanceFromGoal); //squaring imcreases the fitness as the dot gets closer to goal

  }
}