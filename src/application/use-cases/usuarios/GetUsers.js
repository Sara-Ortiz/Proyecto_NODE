/**
 * Clase que representa el caso de uso para obtener todos los usuarios.
 * Se encarga de la lógica de negocio para la obtención de todos los usuarios,
 * utilizando un repositorio para interactuar con la fuente de datos.
 * @class
 */
export default class GetUsers {
    /**
     * Crea una instancia de GetUsers.
     * @constructor
     * @param {object} userRepository - El repositorio de usuarios encargado de la persistencia de datos.
     */
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Ejecuta el caso de uso para obtener una lista de todos los usuarios.
     * Delega la tarea de búsqueda al repositorio.
     * @async
     * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de objetos de usuarios.
     */
    async execute() {
        return await this.userRepository.findAll();
    }
}