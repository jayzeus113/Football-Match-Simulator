import Player from "./Player.js";

export default class Defender extends Player {
    constructor(name, type = "Defender") {
        super(name, type);
    }

    tackle() {
        console.log("Tackling");
    }

    clear() {
        console.log("Clearing the ball");
    }

    mark() {
        console.log("Marking an oponent player");
    }
}