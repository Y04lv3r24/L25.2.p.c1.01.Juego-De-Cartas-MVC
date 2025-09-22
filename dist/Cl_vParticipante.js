export default class Cl_vParticipante {
    constructor() {
        this.controlador = null;
        this.inNombre = document.getElementById("participanteForm_inNombre");
        this.inCarta1 = document.getElementById("participanteForm_inCarta1");
        this.inCarta2 = document.getElementById("participanteForm_inCarta2");
        this.inCarta3 = document.getElementById("participanteForm_inCarta3");
        this.btProcesar = document.getElementById("participanteForm_btProcesar");
        //Validar que los elementos existen
        if (!this.inNombre || !this.inCarta1 || !this.inCarta2 || !this.inCarta3 || !this.btProcesar)
            throw new Error("Elementos del DOM no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("No hay controlador");
            this.controlador.procesarParticipante();
        };
    }
    get nombre() {
        if (!this.inNombre)
            throw new Error("Elemento inNombre no encontrado");
        return this.inNombre.value;
    }
    get carta1() {
        if (!this.inCarta1)
            throw new Error("Elemento inCarta1 no encontrado");
        return +this.inCarta1.value;
    }
    get carta2() {
        if (!this.inCarta2)
            throw new Error("Elemento inCarta2 no encontrado");
        return +this.inCarta2.value;
    }
    get carta3() {
        if (!this.inCarta3)
            throw new Error("Elemento inCarta3 no encontrado");
        return +this.inCarta3.value;
    }
}
