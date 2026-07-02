import Player from "./Player.ts";

export default class Defender extends Player {
    constructor(name:string, type:string = "Defender") {
        super(name, type);
    }

    tackle():void {
        console.log("Tackling");
    }

    clear():void {
        console.log("Clearing the ball");
    }

    mark():void {
        console.log("Marking an oponent player");
    }
}