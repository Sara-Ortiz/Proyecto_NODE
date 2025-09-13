/**
 * Clase que representa el caso de uso para eliminar un cliente.
 * Este caso de uso maneja la lógica de negocio para la eliminación de un cliente,
 * utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class DeleteCliente {
    /**
     * Crea una instancia de DeleteCliente.
     * @param {object} clienteRepository - El repositorio de clientes encargado de la persistencia de datos.
     */
    constructor(clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    /**
     * Ejecuta el caso de uso para eliminar un cliente por su ID.
     * Delega la tarea de eliminación al repositorio.
     * @async
     * @param {string} id - El ID único del cliente a eliminar.
     * @returns {Promise<boolean>} Una promesa que se resuelve en `true` si el cliente fue eliminado correctamente, o `false` en caso contrario.
     */
    async execute(id) {
        return await this.clienteRepository.delete(id);
    }
}