import Player from "./Player.ts";

export default class Striker extends Player {
    constructor(name:string, type:string = "Striker") {
        super(name, type);
    }
    shoot():void {
        console.log("Shooting the ball");
    }

    finish():void {
        console.log("Finishing the game");
    }

    dribble():void {
        console.log("Dribbling")
    }
}