export default class Commentary {
    constructor(language) {
        this._language = language;
    }

    goal(player) {
        console.log(`${player.getName()} scored a Goal!\n`);
    }

    stop(player) {
        console.log(`${player.getName()} stopped the ball!\n`)
    }

    sayTeam(team) {
        console.log(team.getTeamName() + '\n');
        console.log("Position  Name");
        team.getTeam().map(player => console.log(`${player.getPosition()}     |  ${player.getName()}`));
    }

    matchStarted(team1, team2) {
        console.log("Match started\n");
        this.sayTeam(team1);
        console.log("\n\n-----------------------------------  Versus  -----------------------------------\n\n");
        this.sayTeam(team2);
    }

    matchEnded(score1, score2, team1, team2) {
        console.log(`\nThe final score of the match is \n ${team1.getTeamName()} : ${score1} | ${team2.getTeamName()} : ${score2}\n`);
        console.log("Match ended");
        if(score1 > score2) {
            console.log(`team1 won! with a lead of ${score1 - score2}\n`);
        } else if(score2 > score1) {
            console.log(`Team2 won! with a lead of ${score2 - score1}\n`);
        } else {
            console.log("Draw\n");
        }
    }
}