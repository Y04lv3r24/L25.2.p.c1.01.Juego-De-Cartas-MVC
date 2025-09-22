/** JUEGO DE CARTAS
En el juego a cada participante se le entregan 3 cartas numeradas del 1 al 12, gana quien
sume mayor puntuación. Se desea conocer a) la puntuación de cada participante, b) el nombre
del ganador, c) el porcentaje de jugadores con menos de 10 puntos.
Se tiene que el formato para la salida de los requerimientos solicitados es:

El participante Juan tiene una puntuación de 8
El participante José tiene una puntuación de 14
El participante Rosa tiene una puntuación de 27
Nombre del ganador: Rosa
Porcentaje de jugadores con menos de 10 puntos:33.33%

La salida corresponde a los siguientes datos del participante (nombre, carta1, carta2, carta3):
(Juan,1,5,2) (José, 12,1,1) (Rosa, 10,9,8)

REQUISITO EXTRA: Cantidad de veces que salio la carta con el numero 1
 */
import Cl_vJuego from "./Cl_vJuego.js";
import Cl_mJuego from "./Cl_mJuego.js";
import Cl_controlador from "./Cl_Controlador.js";
export default class Cl_principal {
    constructor() {
        let vista = new Cl_vJuego();
        let modelo = new Cl_mJuego();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}
