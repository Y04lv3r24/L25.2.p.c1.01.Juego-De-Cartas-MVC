import Cl_mJuego from "./Cl_mJuego.js";
import Cl_vJuego from "./Cl_vJuego.js";

export default class Cl_Controlador {
    public modelo: Cl_mJuego;
    public vista: Cl_vJuego;

    constructor(modelo: Cl_mJuego, vista: Cl_vJuego) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarParticipante(){
        this.modelo.procesarParticipante(this.vista.procesarParticipante());
        this.vista.reportarParticipante({
            ganador: this.modelo.obtenerGanador(),
            porcentajeParticipantesConMenos10Puntos: this.modelo.calcularPorcentajeParticipantesConMenos10Puntos(),
            cartaN1: this.modelo.obtenerCntCartaN1()
        })
    }
}