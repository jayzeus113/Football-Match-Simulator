import { chooseOneOf, getRandomPlayer } from "../helper.ts";
import type Commentary from "./Commentary/EnglishCommentary.ts";
import Player from "./Players/Player.ts";
import type Team from "./Team.ts";

export default class Match {
    private _team1: Team;
    private _team2: Team;
    private _commentary: Commentary;
    private _scoreOfTeam1: number;
    private _scoreOfTeam2: number;
    
    constructor(team1:Team, team2:Team, commentary:Commentary) {
        this._team1 = team1;
        this._team2 = team2;
        this._commentary = commentary;
        this._scoreOfTeam1 = 0;
        this._scoreOfTeam2 = 0;
    }

    start():void {
        this._commentary.matchStarted(this._team1, this._team2);
    }

    events():void {
        let isGoal = chooseOneOf(2);
        let is_team2 = chooseOneOf(2);

        if(is_team2) {
            if(isGoal) {
                this._scoreOfTeam2++;
                const goalScorer:Player = getRandomPlayer(this._team2)!;
                this._commentary.goal(goalScorer);
            } else {
                const stoppingPlayer:Player = getRandomPlayer(this._team1)!;
                this._commentary.stop(stoppingPlayer);
            }
        } else {
            if(isGoal) {
                this._scoreOfTeam1++;
                const goalScorer:Player = getRandomPlayer(this._team1)!;
                this._commentary.goal(goalScorer);
            } else {
                const stoppingPlayer:Player = getRandomPlayer(this._team2)!;
                this._commentary.stop(stoppingPlayer);
            }
        }
    }

    end():void {
        this._commentary.matchEnded(this._scoreOfTeam1, this._scoreOfTeam2, this._team1, this._team2);
    }
}