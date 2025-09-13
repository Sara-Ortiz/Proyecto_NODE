//clase user pascalCase
//clase user pascalCase

/**
 * Representa la entidad de un usuario en el sistema.
 * @class
 */
class User { //entidad User
    /**
     * Crea una instancia de la clase User.
     * @constructor
     * @param {object} userData - Los datos iniciales del usuario.
     * @param {string} userData.id - El identificador único del usuario.
     * @param {string} userData.name - El nombre completo del usuario.
     * @param {string} userData.email - El correo electrónico del usuario.
     * @param {string} userData.password - La contraseña del usuario.
     * @param {string} userData.status - El estado actual del usuario (e.g., 'active', 'inactive').
     */
    constructor({id, name, email, password, status}){
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.status = status;
    }
}

export default User;