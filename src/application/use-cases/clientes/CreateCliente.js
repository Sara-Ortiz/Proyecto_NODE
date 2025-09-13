/**
 * Clase que representa el caso de uso para crear un nuevo cliente.
 * Este caso de uso se encarga de la lógica de negocio para la creación
 * de un cliente, utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class CreateCliente {
  /**
   * Crea una instancia de CreateCliente.
   * @param {object} clienteRepository - El repositorio de clientes encargado de la persistencia de datos.
   */
  constructor(clienteRepository) {
    this.clienteRepository = clienteRepository;
  }

  /**
   * Ejecuta el caso de uso para crear un cliente.
   * Delega la tarea de creación al repositorio.
   * @async
   * @param {object} clienteData - Los datos del cliente a crear.
   * @returns {Promise<object>} Una promesa que se resuelve con el objeto del cliente creado.
   */
  async execute(clienteData) {
    return await this.clienteRepository.create(clienteData);
  }
}