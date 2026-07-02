import Player from "./Player.js";

export default class GoalKeeper extends Player {
    constructor(name, type="GoalKeeper") {
        super(name, type);
    }
    saveGoal() {
        console.log("Saving Goal");
    }

    longPass() {
        console.log("Taking a long shoot");
    }
}