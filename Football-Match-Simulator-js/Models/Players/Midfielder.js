import Player from "./Player.js";

export default class Midfielder extends Player {
    constructor(name, type = "Midfielder") {
        super(name, type);
    }
    press() {
        console.log("Pressing");
    }

    support() {
        console.log("Supporting for building an attack");
    }
}