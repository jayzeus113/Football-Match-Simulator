import Commentary from './Models/Commentary/EnglishCommentary.ts';
import Match from './Models/Match.ts';
import Defender from './Models/Players/Defender.ts';
import GoalKeeper from './Models/Players/GoalKeeper.ts';
import Midfielder from './Models/Players/Midfielder.ts';
import Striker from './Models/Players/Striker.ts';
import Team  from './Models/Team.ts';


const s1 = new Striker('s1');
const s2 = new Striker('s2');
const s3 = new Striker('s3');
const s4 = new Striker('s4');
const m1 = new Midfielder('m1');
const m2 = new Midfielder('m2');
const m3 = new Midfielder('m3');
const d1 = new Defender('d1');
const d2 = new Defender('d2');
const d3 = new Defender('d3');
const g1 = new GoalKeeper('g1');


const team1 = new Team('t1');

team1.addPlayer(s1);
team1.addPlayer(s2);
team1.addPlayer(s3);
team1.addPlayer(s4);
team1.addPlayer(m1);
team1.addPlayer(m2);
team1.addPlayer(m3);
team1.addPlayer(d1);
team1.addPlayer(d2);
team1.addPlayer(d3);
team1.addPlayer(g1);

const s5 = new Striker('s5');
const s6 = new Striker('s6');
const s7 = new Striker('s7');
const s8 = new Striker('s8');
const m4 = new Midfielder('m4');
const m5 = new Midfielder('m5');
const m6 = new Midfielder('m6');
const d4 = new Defender('d4');
const d5 = new Defender('d5');
const d6 = new Defender('d6');
const g2 = new GoalKeeper('g2');

const team2 = new Team('t2');

team2.addPlayer(s5);
team2.addPlayer(s6);
team2.addPlayer(s7);
team2.addPlayer(s8);
team2.addPlayer(m4);
team2.addPlayer(m5);
team2.addPlayer(m6);
team2.addPlayer(d4);
team2.addPlayer(d5);
team2.addPlayer(d6);
team2.addPlayer(g2);

const commentary = new Commentary('english');


let match = new Match(team1, team2, commentary);

match.start();
const events = 10;
for(let i = 0; i<events; i++) match.events();
match.end();