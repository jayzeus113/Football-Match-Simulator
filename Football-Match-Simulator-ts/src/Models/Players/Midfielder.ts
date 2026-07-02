import Player from "./Player.ts";

export default class Midfielder extends Player {
    constructor(name:string, type:string = "Midfielder") {
        super(name, type);
    }
    press():void {
        console.log("Pressing");
    }

    support():void {
        console.log("Supporting for building an attack");
    }
}