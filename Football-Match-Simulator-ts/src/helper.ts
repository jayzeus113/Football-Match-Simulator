import type Team from "./Models/Team.ts";

export function chooseOneOf(choices:number) {
    // choose one from a given number of choices
    return Math.floor(Math.random() * choices);
}

export function getRandomPlayer(team1:Team) {
    // chooses a random player from the team
    return team1.getPlayer(chooseOneOf(team1.size()));
}