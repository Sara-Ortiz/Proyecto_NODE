/**
 * Clase que representa el caso de uso para eliminar un usuario.
 * Este caso de uso maneja la lógica de negocio para la eliminación de un usuario,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class DeleteUser {
    /**
     * Crea una instancia de DeleteUser.
     * @constructor
     * @param {object} userRepository - El repositorio de usuarios encargado de la persistencia de datos.
     */
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Ejecuta el caso de uso para eliminar un usuario por su ID.
     * Delega la tarea de eliminación al repositorio.
     * @async
     * @param {string} id - El ID único del usuario a eliminar.
     * @returns {Promise<boolean>} Una promesa que se resuelve en `true` si el usuario fue eliminado correctamente, o `false` en caso contrario.
     */
    async execute(id) {
        return await this.userRepository.delete(id);
    }
}