/**
 * Clase que representa el caso de uso para obtener un usuario por su ID.
 * Se encarga de la lógica de negocio para la búsqueda de un usuario específico,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class GetUsersById {
    /**
     * Crea una instancia de GetUsersById.
     * @constructor
     * @param {object} userRepository - El repositorio de usuarios encargado de la persistencia de datos.
     */
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Ejecuta el caso de uso para buscar un usuario por su ID.
     * Delega la tarea de búsqueda al repositorio.
     * @async
     * @param {string} id - El ID único del usuario a buscar.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el objeto del usuario encontrado, o `null` si no se encuentra.
     */
    async execute (id) {
        return await this.userRepository.findById(id);
    }
}