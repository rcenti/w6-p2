
class star {
    x;
    y;
    speedx;
    speedy;

    constructor(x, y, speedx, speedy){
        this.x = x;
        this.y = y;
        this.speedx = speedx;
        this.speedy = speedy;
    }
    draw(){
       fill(255, 234, 0);
        noStroke();
        triangle(this.x, this.y - 50, this.x - 20, this.y, this.x + 20, this.y);
        triangle(this.x - 50, this.y - 20, this.x, this.y - 20, this.x, this.y + 10);
        triangle(this.x + 50, this.y - 20, this.x, this.y - 20, this.x, this.y + 10);
        triangle(this.x - 20, this.y - 5, this.x, this.y + 10, this.x - 35, this.y + 30);
        triangle(this.x, this.y + 10, this.x + 20, this.y - 5, this.x + 35, this.y + 30); 
    }

    fall(speed){
        this.x += this.speedx * speed;

    }

    shoot(speed){
       this.y += this.speedy * speed;
    }
    }

let fallingStar = new star(0, 200, 2, 2);
let shootingStar = new star(200, 0, 2, 2);



function setup() {
    createCanvas(400, 400);
}

function draw() {
    background(0);
    shootingStar.shoot(1);
    shootingStar.draw();
    
    fallingStar.fall(2);
    fallingStar.draw();

}

/**
 * Draws a star at the given coordinates.
 * @param {number} x 
 * @param {number} y 
 */
//function star(x, y) {
 //   fill(255, 234, 0);
  //  noStroke();
  //  triangle(x, y - 50, x - 20, y, x + 20, y);
  //  triangle(x - 50, y - 20, x, y - 20, x, y + 10);
   // triangle(x + 50, y - 20, x, y - 20, x, y + 10);
   // triangle(x - 20, y - 5, x, y + 10, x - 35, y + 30);
   /// triangle(x, y + 10, x + 20, y - 5, x + 35, y + 30);
//}