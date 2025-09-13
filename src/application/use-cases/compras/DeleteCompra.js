/**
 * Clase que representa el caso de uso para eliminar una compra.
 * Este caso de uso maneja la lógica de negocio para la eliminación de una compra,
 * utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class DeleteCompra {
    /**
     * Crea una instancia de DeleteCompra.
     * @param {object} compraRepository - El repositorio de compras encargado de la persistencia de datos.
     */
    constructor(compraRepository) {
        this.compraRepository = compraRepository;
    }

    /**
     * Ejecuta el caso de uso para eliminar una compra por su ID.
     * Delega la tarea de eliminación al repositorio.
     * @async
     * @param {string} id - El ID único de la compra a eliminar.
     * @returns {Promise<boolean>} Una promesa que se resuelve en `true` si la compra fue eliminada correctamente, o `false` en caso contrario.
     */
    async execute(id) {
        return await this.compraRepository.delete(id);
    }
}