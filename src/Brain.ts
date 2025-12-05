import p5 from "p5";

export class Brain {
    p: p5;
    directions: p5.Vector[];
    step: number = 0

    constructor(p: p5, size: number) {
        this.p = p;
        this.directions = new Array(size);
        this.randomize();
    }

    randomize(): void {
        for (let i: number = 0; i < this.directions.length; i++) {
            const randomAngle: number = this.p.random(this.p.TWO_PI);
            this.directions[i] = p5.Vector.fromAngle(randomAngle);
        }
    }
}