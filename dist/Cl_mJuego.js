export default class Cl_mJuego {
    constructor() {
        this.mayorPuntuacion = 0;
        this.nombreGanador = "";
        this.cntParticipantesConMenos10Puntos = 0;
        this.cntTotalParticipantes = 0;
        this.cntCartaN1 = 0;
    }
    procesarParticipante(p) {
        const puntuacion = p.puntuacion();
        //Contador de jugadores:
        this.cntTotalParticipantes++;
        //R1: se calcula en la clase participante
        //R2: Determinar Ganador
        if (puntuacion > this.mayorPuntuacion) {
            this.mayorPuntuacion = puntuacion;
            this.nombreGanador = p.nombre;
        }
        //R3: Contar Participantes con menos de 10 puntos
        if (puntuacion < 10) {
            this.cntParticipantesConMenos10Puntos++;
        }
        //R4: Contar Cartas con el numero 1
        if (p.carta1 == 1) {
            this.cntCartaN1++;
        }
        if (p.carta2 == 1) {
            this.cntCartaN1++;
        }
        if (p.carta3 == 1) {
            this.cntCartaN1++;
        }
    }
    obtenerGanador() {
        return this.nombreGanador;
    }
    calcularPorcentajeParticipantesConMenos10Puntos() {
        if (this.cntTotalParticipantes == 0) {
            return 0;
        }
        return (this.cntParticipantesConMenos10Puntos / this.cntTotalParticipantes) * 100;
    }
    obtenerCntCartaN1() {
        return this.cntCartaN1;
    }
}
