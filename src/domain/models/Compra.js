/**
 * Representa la entidad de una compra o pedido.
 * @class
 */
class Compra {
    /**
     * Crea una instancia de la clase Compra.
     * @constructor
     * @param {object} compraData - Los datos de la compra.
     * @param {string} compraData.cliente - El nombre del cliente.
     * @param {string} compraData.telefono - El número de teléfono del cliente.
     * @param {Date} compraData.fecha - La fecha de la compra.
     * @param {Array<object>} compraData.items - Un arreglo de objetos, donde cada uno representa un ítem de la compra.
     * @param {string} compraData.items[].producto - El nombre del producto.
     * @param {number} compraData.items[].cantidad - La cantidad del producto.
     * @param {number} compraData.items[].precio - El precio del producto.
     * @param {boolean} compraData.domicilio - Indica si la compra es para envío a domicilio.
     * @param {object} compraData.direccion - Un objeto con los detalles de la dirección.
     * @param {string} compraData.direccion.calle - La calle de la dirección.
     * @param {string} compraData.direccion.ciudad - La ciudad de la dirección.
     * @param {number} compraData.total - El valor total de la compra.
     */
    constructor({cliente, telefono, fecha, items, domicilio, direccion, total}){
        this.cliente = cliente;
        this.telefono = telefono;
        this.fecha = fecha;
        this.items = items;
        this.domicilio = domicilio;
        this.direccion = direccion;
        this.total = total;
    }
}

export default Compra;