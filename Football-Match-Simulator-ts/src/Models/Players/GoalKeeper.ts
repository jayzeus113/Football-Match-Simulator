import Player from "./Player.ts";

export default class GoalKeeper extends Player {
    constructor(name:string, type:string="GoalKeeper") {
        super(name, type);
    }
    saveGoal():void {
        console.log("Saving Goal");
    }

    longPass():void {
        console.log("Taking a long shoot");
    }
}