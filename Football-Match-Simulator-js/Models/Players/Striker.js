import Player from "./Player.js";

export default class Striker extends Player {
    constructor(name, type = "Striker") {
        super(name, type);
    }
    shoot() {
        console.log("Shooting the ball");
    }

    finish() {
        console.log("Finishing the game");
    }

    dribble() {
        console.lop("Dribbling")
    }
}