/**
 * Clase que representa el caso de uso para actualizar un usuario existente.
 * Se encarga de la lógica de negocio para la modificación de un usuario,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class UpdateUser {
    /**
     * Crea una instancia de UpdateUser.
     * @constructor
     * @param {object} userRepository - El repositorio de usuarios encargado de la persistencia de datos.
     */
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Ejecuta el caso de uso para actualizar un usuario por su ID.
     * @async
     * @param {string} id - El ID único del usuario a actualizar.
     * @param {object} datosActualizados - Los datos a actualizar en el usuario.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto del usuario actualizado,
     * o `null` si no se encontró un usuario con el ID proporcionado.
     */
    async execute(id, datosActualizados) {
        // Llama directamente al método 'update' del repositorio.
        const userActualizado = await this.userRepository.update(id, datosActualizados);

        // Opcional: verifica si la compra fue encontrada y actualizada.
        if (!userActualizado) {
            console.warn(`No se encontró ninguna compra con el id: ${id}`);
            return null; // Devuelve null si no se encontró
        }

        return userActualizado;
    }
}