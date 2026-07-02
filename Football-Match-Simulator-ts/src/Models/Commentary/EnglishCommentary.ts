import type Player from "../Players/Player.ts";
import type Team from "../Team.ts";
import type ICommentary from "./ICommentary.ts";

export default class EnglishCommentary implements ICommentary {
    private _language: string;
    constructor(language:string) {
        this._language = language;
    }

    goal(player:Player):void {
        console.log(`${player.getName()} scored a Goal!\n`);
    }

    stop(player:Player):void {
        console.log(`${player.getName()} stopped the ball!\n`)
    }

    sayTeam(team:Team):void {
        console.log("Team Name:", team.getTeamName() + '\n');
        console.log("Position Name");
        team.getTeam().map(player => console.log(`${player.getPosition()}  ${player.getName()}`));
    }

    matchStarted(team1:Team, team2:Team):void {
        console.log("Match started\n");
        this.sayTeam(team1);
        console.log("\n\n-----------------------------------  Versus  -----------------------------------\n\n");
        this.sayTeam(team2);
    }

    matchEnded(score1:number, score2:number, team1:Team, team2:Team) {
        console.log(`\nThe final score of the match is \n ${team1.getTeamName()} : ${score1} | ${team2.getTeamName()} : ${score2}\n`);
        console.log("Match ended");
        if(score1 > score2) {
            console.log(`${team1.getTeamName()} won! with a lead of ${score1 - score2}\n`);
        } else if(score2 > score1) {
            console.log(`${team2.getTeamName()} won! with a lead of ${score2 - score1}\n`);
        } else {
            console.log("Draw\n");
        }
    }
}