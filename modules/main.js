import Floor from '../modules/ground.js';
import Character from '../modules/character.js';

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')


canvas.width = 500;
canvas.height = 500;


const ground = new Floor('green');
const player = new Character(canvas,'blue')

class main{
    constructor(){
        this.fps = 60;
    }
    draw(){
        player.draw(ctx);
        ground.draw(ctx);
        
    }
    update(){

    }
}

const game = new main();

game.draw()

// FPS, each set interval is in ms/ divide by 60 to get how many seconds per frame.

const animate = function(){

  setInterval(()=>{
   
  },1000 / game.fps)
    

}

animate()

