export default class Player {
    constructor(name, type = "Player") {
        this._name = name;
        this._type = type;
    }

    getName() {
        return this._name;
    }

    getPosition() {
        return this._type;
    }
    run() {
        console.log("Running")
    }

    pass() {
        console.log("Passing the ball");
    }

    celebrate() {
        console.log("Celebrating");
    }
}