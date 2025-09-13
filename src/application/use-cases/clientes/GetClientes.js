/**
 * Clase que representa el caso de uso para obtener todos los clientes.
 * Se encarga de la lógica de negocio para la obtención de todos los clientes,
 * utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class GetClientes {
  /**
   * Crea una instancia de GetClientes.
   * @param {object} clienteRepository - El repositorio de clientes encargado de la persistencia de datos.
   */
  constructor(clienteRepository) {
    this.clienteRepository = clienteRepository;
  }

  /**
   * Ejecuta el caso de uso para obtener una lista de todos los clientes.
   * Delega la tarea de búsqueda al repositorio.
   * @async
   * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de objetos de clientes.
   */
  async execute() {
    return await this.clienteRepository.findAll();
  }
}