export default class Cl_Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarParticipante() {
        this.modelo.procesarParticipante(this.vista.procesarParticipante());
        this.vista.reportarParticipante({
            ganador: this.modelo.obtenerGanador(),
            porcentajeParticipantesConMenos10Puntos: this.modelo.calcularPorcentajeParticipantesConMenos10Puntos(),
            cartaN1: this.modelo.obtenerCntCartaN1()
        });
    }
}
