import { EstrategiaPago } from "./EstrategiaPago";

export class PagoPayPal implements EstrategiaPago {

    realizarPago(monto: number): void {
        console.log(
            `Pago de $${monto} realizado con PayPal`
        );
    }

}