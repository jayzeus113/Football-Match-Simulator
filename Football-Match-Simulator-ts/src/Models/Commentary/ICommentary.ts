import type Player from "../Players/Player.ts";
import type Team from "../Team.ts";

export default interface ICommentary {
    goal(player:Player) : void;

    stop(player:Player) : void;

    sayTeam(team:Team) : void;

    matchStarted(team1:Team, team2:Team) :void;

    matchEnded(score1:number, score2:number, team1:Team, team2:Team) : void;
}