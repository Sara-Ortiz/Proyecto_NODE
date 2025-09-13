/**
 * Clase que representa el caso de uso para obtener todas las compras.
 * Se encarga de la lógica de negocio para la obtención de todas las compras,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class GetCompras {
  /**
   * Crea una instancia de GetCompras.
   * @constructor
   * @param {object} compraRepository - El repositorio de compras encargado de la persistencia de datos.
   */
  constructor(compraRepository) {
    this.compraRepository = compraRepository;
  }
 
  /**
   * Ejecuta el caso de uso para obtener una lista de todas las compras.
   * Delega la tarea de búsqueda al repositorio.
   * @async
   * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de objetos de compras.
   */
  async execute() {
    return await this.compraRepository.findAll();
  }
}