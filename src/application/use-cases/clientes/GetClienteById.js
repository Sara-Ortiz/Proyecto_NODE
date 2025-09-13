/**
 * Clase que representa el caso de uso para obtener un cliente por su ID.
 * Se encarga de la lógica de negocio para la búsqueda de un cliente específico,
 * utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class GetClienteById {
  /**
   * Crea una instancia de GetClienteById.
   * @param {object} clienteRepository - El repositorio de clientes encargado de la persistencia de datos.
   */
  constructor(clienteRepository) {
    this.clienteRepository = clienteRepository;
  }

  /**
   * Ejecuta el caso de uso para buscar un cliente por su ID.
   * Delega la tarea de búsqueda al repositorio.
   * @async
   * @param {string} id - El ID único del cliente a buscar.
   * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto del cliente encontrado, o `null` si no se encuentra.
   */
  async execute(id) {
    return await this.clienteRepository.findById(id);
  }
}