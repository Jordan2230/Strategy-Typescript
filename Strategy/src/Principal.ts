import { CarritoCompras } from "./CarritoCompras";
import { PagoTarjetaCredito } from "./PagoTarjetaCredito";
import { PagoPayPal } from "./PagoPayPal";
import { PagoTransferencia } from "./PagoTransferencia";

const carrito = new CarritoCompras(
    new PagoTarjetaCredito()
);

carrito.procesarPago(100);

carrito.cambiarEstrategia(
    new PagoPayPal()
);

carrito.procesarPago(200);

carrito.cambiarEstrategia(
    new PagoTransferencia()
);

carrito.procesarPago(300);