
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')

export default class Floor{
    constructor(color){
        this.x = 0;
        this.height = 50;
        this.y = (canvas.height - this.height)
        this.width = canvas.width;
        this.fillStyle = color
        
    }
    draw(ctx){
        ctx.fillStyle = this.fillStyle
        ctx.fillRect(this.x,this.y,this.width,this.height)
    }
    update(){

    }
}

