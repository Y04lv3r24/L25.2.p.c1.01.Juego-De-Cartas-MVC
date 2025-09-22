export default class Cl_Participante {
    private _nombre : string = "";
    private _carta1 : number = 1;
    private _carta2 : number = 1;
    private _carta3 : number = 1;

    constructor({nombre = "", carta1 = 1, carta2 = 1, carta3 = 1}){
        this.nombre = nombre;
        this.carta1 = carta1;
        this.carta2 = carta2;
        this.carta3 = carta3;
    }
    public puntuacion(){
        return this._carta1 + this._carta2 + this._carta3
    }
    public set nombre(nombre : string){
        this._nombre = nombre;
    }
    public set carta1(carta1 : number){
        this._carta1 = carta1;
    }
    public set carta2(carta2 : number){
        this._carta2 = carta2;
    }
    public set carta3(carta3 : number){
        this._carta3 = carta3;
    }
    public get nombre(){
        return this._nombre;
    }
    public get carta1(){
        return this._carta1;
    }
    public get carta2(){
        return this._carta2;
    }
    public get carta3(){
        return this._carta3;
    }
}
