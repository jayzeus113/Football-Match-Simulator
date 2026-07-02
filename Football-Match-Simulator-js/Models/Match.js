import { chooseOneOf, getRandomPlayer } from "../helper.js";
import Player from "./Players/Player.js";

export default class Match {
    constructor(_team1, _team2, commentary) {
        this._team1 = _team1;
        this._team2 = _team2;
        this._commentary = commentary;
        this._scoreOfTeam1 = 0;
        this._scoreOfTeam2 = 0;
    }

    start() {
        this._commentary.matchStarted(this._team1, this._team2);
    }

    events() {
        let isGoal = chooseOneOf(2);
        let is_team2 = chooseOneOf(2);

        if(is_team2) {
            if(isGoal) {
                this._scoreOfTeam2++;
                const goalScorer = getRandomPlayer(this._team2);
                this._commentary.goal(goalScorer);
            } else {
                const stoppingPlayer = getRandomPlayer(this._team1);
                this._commentary.stop(stoppingPlayer);
            }
        } else {
            if(isGoal) {
                this._scoreOfTeam1++;
                const goalScorer = getRandomPlayer(this._team1);
                this._commentary.goal(goalScorer);
            } else {
                const stoppingPlayer = getRandomPlayer(this._team2);
                this._commentary.stop(stoppingPlayer);
            }
        }
    }

    end() {
        this._commentary.matchEnded(this._scoreOfTeam1, this._scoreOfTeam2, this._team1, this._team2);
    }
}