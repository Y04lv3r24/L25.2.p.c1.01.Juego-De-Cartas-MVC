export default class Cl_Participante {
    constructor({ nombre = "", carta1 = 1, carta2 = 1, carta3 = 1 }) {
        this._nombre = "";
        this._carta1 = 1;
        this._carta2 = 1;
        this._carta3 = 1;
        this.nombre = nombre;
        this.carta1 = carta1;
        this.carta2 = carta2;
        this.carta3 = carta3;
    }
    puntuacion() {
        return this._carta1 + this._carta2 + this._carta3;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    set carta1(carta1) {
        this._carta1 = carta1;
    }
    set carta2(carta2) {
        this._carta2 = carta2;
    }
    set carta3(carta3) {
        this._carta3 = carta3;
    }
    get nombre() {
        return this._nombre;
    }
    get carta1() {
        return this._carta1;
    }
    get carta2() {
        return this._carta2;
    }
    get carta3() {
        return this._carta3;
    }
}
