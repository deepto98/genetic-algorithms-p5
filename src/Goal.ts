import p5 from 'p5';
 
export class Goal {
    p: p5;
    position: p5.Vector;

    constructor(p: p5, x: number, y: number) {
        this.p = p;
        this.position = p.createVector(x, y, 10, 10);
    }

    show(): void {
        this.p.fill(255,0,0);
        this.p.ellipse(this.position.x, this.position.y, 10, 10);
    } 
}