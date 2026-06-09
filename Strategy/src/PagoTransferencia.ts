import { EstrategiaPago } from "./EstrategiaPago";

export class PagoTransferencia implements EstrategiaPago {

    realizarPago(monto: number): void {
        console.log(
            `Pago de $${monto} realizado mediante Transferencia Bancaria`
        );
    }

}