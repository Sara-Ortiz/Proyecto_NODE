/**
 * Clase que representa el caso de uso para actualizar un cliente existente.
 * Este caso de uso se encarga de la lógica de negocio para la modificación de un cliente,
 * utilizando un repositorio para interactuar con la fuente de datos.
 */
export default class UpdateCliente {
    /**
     * Crea una instancia de UpdateCliente.
     * @param {object} clienteRepository - El repositorio de clientes encargado de la persistencia de datos.
     */
    constructor(clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    /**
     * Ejecuta el caso de uso para actualizar un cliente por su ID.
     * @async
     * @param {string} id - El ID único del cliente a actualizar.
     * @param {object} datosActualizados - Los datos a actualizar en el cliente.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto del cliente actualizado,
     * o `null` si no se encontró un cliente con el ID proporcionado.
     */
    async execute(id, datosActualizados) {
        // Llama directamente al método 'update' del repositorio.
        const clienteActualizado = await this.clienteRepository.update(id, datosActualizados);

        // Opcional: verifica si el cliente fue encontrado y actualizado.
        if (!clienteActualizado) {
            console.warn(`No se encontró ningun cliente con el id: ${id}`);
            return null; // Devuelve null si no se encontró
        }
        
        return clienteActualizado;
    }
}