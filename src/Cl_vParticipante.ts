import Cl_Controlador from "./Cl_Controlador.js";

export default class Cl_vParticipante {
    public controlador: Cl_Controlador | null = null;
    private inNombre: HTMLInputElement;
    private inCarta1: HTMLInputElement;
    private inCarta2: HTMLInputElement;
    private inCarta3: HTMLInputElement;
    public btProcesar: HTMLElement;

    constructor(){
        this.inNombre = document.getElementById("participanteForm_inNombre") as HTMLInputElement;
        this.inCarta1 = document.getElementById("participanteForm_inCarta1") as HTMLInputElement;
        this.inCarta2 = document.getElementById("participanteForm_inCarta2") as HTMLInputElement;
        this.inCarta3 = document.getElementById("participanteForm_inCarta3") as HTMLInputElement;
        this.btProcesar = document.getElementById("participanteForm_btProcesar") as HTMLElement;
        
        //Validar que los elementos existen
        if (!this.inNombre || !this.inCarta1 || !this.inCarta2 || !this.inCarta3 || !this.btProcesar)
            throw new Error("Elementos del DOM no encontrados");

        this.btProcesar.onclick = () => {
                if (!this.controlador) throw new Error("No hay controlador");
                    this.controlador.procesarParticipante();
            };
        }
    get nombre(): string {
        if (!this.inNombre) throw new Error("Elemento inNombre no encontrado");
        return this.inNombre.value;
    }
    get carta1(): number{
        if (!this.inCarta1) throw new Error("Elemento inCarta1 no encontrado");
        return +this.inCarta1.value;
    }
    get carta2(): number{
        if (!this.inCarta2) throw new Error("Elemento inCarta2 no encontrado");
        return +this.inCarta2.value;
    }
    get carta3(): number{
        if (!this.inCarta3) throw new Error("Elemento inCarta3 no encontrado");
        return +this.inCarta3.value;
    }
}