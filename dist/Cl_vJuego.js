import Cl_mParticipante from "./Cl_mParticipante.js";
import Cl_vParticipante from "./Cl_vParticipante.js";
export default class Cl_vJuego {
    constructor() {
        this._controlador = null;
        this.mParticipante = null;
        this.salida = document.getElementById("mainForm_salida");
        if (!this.salida)
            throw new Error("Elemento salida no encontrado");
        this.vParticipante = new Cl_vParticipante();
    }
    set controlador(controlador) {
        this._controlador = controlador;
        this.vParticipante.controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    procesarParticipante() {
        this.mParticipante = new Cl_mParticipante({
            nombre: this.vParticipante.nombre,
            carta1: this.vParticipante.carta1,
            carta2: this.vParticipante.carta2,
            carta3: this.vParticipante.carta3,
        });
        return this.mParticipante;
    }
    reportarParticipante({ ganador = "", porcentajeParticipantesConMenos10Puntos = 0, cartaN1 = 0, }) {
        if (!this.mParticipante)
            throw new Error("No hay artículo procesado");
        this.salida.innerHTML += `<br><br>El Participante ${this.mParticipante.nombre}: tiene una puntuacion de ${this.mParticipante.puntuacion()}
        <br><br>el Ganador es: ${ganador}<br>El Porcentaje Participantes con menos de 10 puntos es: ${porcentajeParticipantesConMenos10Puntos}%
        <br>EL numero de veces que salio la Carta con el numero 1 es: ${cartaN1} `;
    }
}
