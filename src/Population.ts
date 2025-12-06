import { Dot } from "./Dot";
import p5 from 'p5';
import { Goal } from "./Goal";

export class Population {
    p: p5;
    dots: Dot[]

    constructor(p: p5, size: number) {
        this.p = p;
        this.createPopulation(size);
    }

    createPopulation(size: number): void {
        this.dots = new Array(size);
        for (let i: number = 0; i < size; i++) {
            this.dots[i] = new Dot(this.p);
        }
    }

    show(): void {
        for (let i: number = 0; i < this.dots.length; i++) {
            this.dots[i].show();
        }
    }

    update(): void {
        for (let i: number = 0; i < this.dots.length; i++) {
            this.dots[i].update();
        }
    }

    calculateFitness(goal: Goal): void {
        for (let i: number = 0; i < this.dots.length; i++) {
            this.dots[i].calculateFitness(goal);
        }
    } 
}