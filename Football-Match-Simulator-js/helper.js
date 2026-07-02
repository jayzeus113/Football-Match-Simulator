export function chooseOneOf(choices) {
    return Math.floor(Math.random() * choices);
}

export function getRandomPlayer(team1) {
    return team1.getPlayer(chooseOneOf(team1.size()));
}