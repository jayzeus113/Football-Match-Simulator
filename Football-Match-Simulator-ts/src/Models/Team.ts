import type Player from "./Players/Player.ts";

export default class Team {
    private _players: Player[] = [];
    private _name: string;

    constructor(name:string) {
        this._name = name;
        this._players = [];
    }

    getTeam():Player[] {
        return this._players;
    }

    getTeamName():string {
        return this._name;
    }

    size(): number {
        return this._players.length;
    }

    getPlayer(id:number): Player {
        return this._players[id]!;
    }
    
    addPlayer(player:Player): void{
        this._players.push(player);
    }

    removePlayer(player:Player): void {
        // finding the player
        const index = this._players.indexOf(player);

        // player not found
        if(index == -1) {
            console.log("Player not in the team");
            return;
        }
        
        this._players.splice(index, 1);
    }

    show(): void {
        //iterate over all the players and show their player type
        this._players.map(player => player.getName())
    }
}
