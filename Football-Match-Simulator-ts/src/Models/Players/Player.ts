export default class Player {
    private _name:string;
    private _type:string;

    constructor(name:string, type:string = "Player") {
        this._name = name;
        this._type = type;
    }

    getName():string {
        return this._name;
    }

    getPosition():string {
        return this._type;
    }
    run():void {
        console.log("Running")
    }

    pass():void {
        console.log("Passing the ball");
    }

    celebrate():void {
        console.log("Celebrating");
    }
}