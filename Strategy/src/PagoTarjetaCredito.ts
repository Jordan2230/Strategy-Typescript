import { EstrategiaPago } from "./EstrategiaPago";

export class PagoTarjetaCredito implements EstrategiaPago {

    realizarPago(monto: number): void {
        console.log(
            `Pago de $${monto} realizado con Tarjeta de Crédito`
        );
    }

}