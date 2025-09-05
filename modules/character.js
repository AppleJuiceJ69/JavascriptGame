import Floor from "../modules/ground.js";

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')

const floor = new Floor()



export default class Character{
    constructor(canvas,color){
        this.width = 50;
        this.height = 50;
        this.x = ((canvas.width / 2) - (this.width / 2))
        this.y = (canvas.height - this.height - floor.height)
      
  
        this.fillStyle = color
      

    }
    draw(ctx){
         ctx.fillStyle = this.fillStyle
         ctx.fillRect(this.x,this.y,this.width,this.height)
    }
    update(){

    }
}


// Notes-- floor js is added as a module just in case we change the ground size. This way it will always make the character centered.
// Put width and height above x and y to get there measurements so we can always have perfect center even when changing our code.