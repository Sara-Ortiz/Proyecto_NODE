/**
 * Clase que representa el caso de uso para obtener una compra por su ID.
 * Se encarga de la lógica de negocio para la búsqueda de una compra específica,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class GetCompraById {
  /**
   * Crea una instancia de GetCompraById.
   * @constructor
   * @param {object} compraRepository - El repositorio de compras encargado de la persistencia de datos.
   */
  constructor(compraRepository) {
    this.compraRepository = compraRepository;
  }
 
  /**
   * Ejecuta el caso de uso para buscar una compra por su ID.
   * Delega la tarea de búsqueda al repositorio.
   * @async
   * @param {string} id - El ID único de la compra a buscar.
   * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto de la compra encontrada, o `null` si no se encuentra.
   */
  async execute(id) {
    return await this.compraRepository.findById(id);
  }
}