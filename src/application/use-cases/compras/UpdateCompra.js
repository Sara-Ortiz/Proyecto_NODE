/**
 * Clase que representa el caso de uso para actualizar una compra existente.
 * Se encarga de la lógica de negocio para la modificación de una compra,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class UpdateCompra {
    /**
     * Crea una instancia de UpdateCompra.
     * @constructor
     * @param {object} compraRepository - El repositorio de compras encargado de la persistencia de datos.
     */
    constructor(compraRepository) {
        this.compraRepository = compraRepository;
    }

    /**
     * Ejecuta el caso de uso para actualizar una compra por su ID.
     * @async
     * @param {string} id - El ID único de la compra a actualizar.
     * @param {object} datosActualizados - Los datos a actualizar en la compra.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto de la compra actualizada,
     * o `null` si no se encontró una compra con el ID proporcionado.
     */
    async execute(id, datosActualizados) {
        // Llama directamente al método 'update' del repositorio.
        const compraActualizada = await this.compraRepository.update(id, datosActualizados);

        // Opcional: verifica si la compra fue encontrada y actualizada.
        if (!compraActualizada) {
            console.warn(`No se encontró ninguna compra con el id: ${id}`);
            return null; // Devuelve null si no se encontró
        }
        
        return compraActualizada;
    }
}