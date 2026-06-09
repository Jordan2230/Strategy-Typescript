import { EstrategiaPago } from "./EstrategiaPago";

export class CarritoCompras {

    private estrategiaPago: EstrategiaPago;

    constructor(estrategia: EstrategiaPago) {
        this.estrategiaPago = estrategia;
    }

    cambiarEstrategia(
        estrategia: EstrategiaPago
    ): void {
        this.estrategiaPago = estrategia;
    }

    procesarPago(monto: number): void {
        this.estrategiaPago.realizarPago(monto);
    }

}