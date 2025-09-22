import Cl_mParticipante from "./Cl_mParticipante.js";

export default class Cl_mJuego {
    private mayorPuntuacion: number;
    private nombreGanador: string;
    private cntParticipantesConMenos10Puntos: number;
    private cntTotalParticipantes: number;
    private cntCartaN1: number;

    constructor(){
        this.mayorPuntuacion = 0;
        this.nombreGanador = "";
        this.cntParticipantesConMenos10Puntos = 0;
        this.cntTotalParticipantes = 0;
        this.cntCartaN1 = 0;
}
    public procesarParticipante(p: Cl_mParticipante): void{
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
    public obtenerGanador(): string{
        return this.nombreGanador;
    }
    public calcularPorcentajeParticipantesConMenos10Puntos(): number{
        if (this.cntTotalParticipantes == 0) {
            return 0;
        }
        return (this.cntParticipantesConMenos10Puntos / this.cntTotalParticipantes) * 100;
    }
    public obtenerCntCartaN1(): number{
        return this.cntCartaN1;
    }
}

