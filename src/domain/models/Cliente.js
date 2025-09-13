//clase user pascalCase

//clase user pascalCase

/**
 * Representa la entidad de un cliente.
 * @class
 */
class Cliente { //entidad User
  /**
   * Crea una instancia de la clase Cliente.
   * @constructor
   * @param {object} clienteData - Los datos del cliente.
   * @param {number} clienteData.documento - El número de documento de identificación del cliente.
   * @param {string} clienteData.nombre - El nombre completo del cliente.
   * @param {string} clienteData.email - El correo electrónico del cliente.
   * @param {number} clienteData.whatsapp - El número de WhatsApp del cliente.
   */
  constructor({documento, nombre, email, whatsapp}){
    this.documento = documento;
    this.nombre = nombre;
    this.email = email;
    this.whatsapp = whatsapp;
  }
}

export default Cliente;