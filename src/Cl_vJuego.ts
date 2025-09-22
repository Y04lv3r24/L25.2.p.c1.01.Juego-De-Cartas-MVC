import Cl_mParticipante from "./Cl_mParticipante.js";
import Cl_vParticipante from "./Cl_vParticipante.js";
import Cl_Controlador from "./Cl_Controlador.js";

export default class Cl_vJuego {
    private _controlador: Cl_Controlador | null = null;
    private salida: HTMLElement;
    private vParticipante: Cl_vParticipante;
    private mParticipante: Cl_mParticipante | null = null;
    constructor() {
        this.salida = document.getElementById("mainForm_salida") as HTMLElement;
        if (!this.salida) throw new Error("Elemento salida no encontrado");
        this.vParticipante = new Cl_vParticipante();
    }
    set controlador(controlador: Cl_Controlador | null) {
        this._controlador = controlador;
        this.vParticipante.controlador = controlador;
    }
    get controlador(): Cl_Controlador | null {
        return this._controlador;
    }

    procesarParticipante(): Cl_mParticipante {
        this.mParticipante = new Cl_mParticipante({
            nombre: this.vParticipante.nombre,
            carta1: this.vParticipante.carta1,
            carta2: this.vParticipante.carta2,
            carta3: this.vParticipante.carta3,
        });
        return this.mParticipante;
    }
    reportarParticipante({
        ganador = "",
        porcentajeParticipantesConMenos10Puntos = 0,
        cartaN1 = 0,
    }): void {
        if (!this.mParticipante) throw new Error("No hay artículo procesado");
        this.salida.innerHTML += `<br><br>El Participante ${this.mParticipante.nombre}: tiene una puntuacion de ${this.mParticipante.puntuacion()}
        <br><br>el Ganador es: ${ganador}<br>El Porcentaje Participantes con menos de 10 puntos es: ${porcentajeParticipantesConMenos10Puntos}%
        <br>EL numero de veces que salio la Carta con el numero 1 es: ${cartaN1} `;
    }
}
