/**
 * Clase que representa el caso de uso para crear una nueva compra.
 * Este caso de uso se encarga de la lógica de negocio para la creación
 * de una compra, utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class CreateCompra {
  /**
   * Crea una instancia de CreateCompra.
   * @param {object} compraRepository - El repositorio de compras encargado de la persistencia de datos.
   */
  constructor(compraRepository) {
    this.compraRepository = compraRepository;
  }

  /**
   * Ejecuta el caso de uso para crear una compra.
   * Delega la tarea de creación al repositorio.
   * @async
   * @param {object} compraData - Los datos de la compra a crear.
   * @returns {Promise<object>} Una promesa que se resuelve con el objeto de la compra creada.
   */
  async execute(compraData) {
    return await this.compraRepository.create(compraData);
  }
}