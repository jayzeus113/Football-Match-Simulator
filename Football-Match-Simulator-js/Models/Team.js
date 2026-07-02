export default class Team {
    constructor(name) {
        this._name = name;
        this._players = [];
    }

    getTeam() {
        return this._players;
    }

    getTeamName() {
        return this._name;
    }

    size() {
        return this._players.length;
    }

    getPlayer(id) {
        return this._players[id];
    }
    
    addPlayer(player) {
        this._players.push(player);
    }

    removePlayer(player) {
        // finding the player
        const index = fruits.indexOf(player);

        // player not found
        if(index == -1) {
            console.log("Player not in the team");
            return;
        }
        
        this._players.splice(index, 1);
    }

    show() {
        //iterate over all the players and show their player type
        this._players.map(player => player.constuctor.name)
    }
}
