import bcrypt from 'bcrypt'; //para convertir las contraseñas en hash

/**
 * Clase que representa el caso de uso para crear un nuevo usuario.
 * Este caso de uso se encarga de la lógica de negocio para la creación
 * de un usuario, incluyendo el cifrado de la contraseña para mayor seguridad.
 * @class
 */
export default class CreateUser {
  /**
   * Crea una instancia de CreateUser.
   * @constructor
   * @param {object} userRepository - El repositorio de usuarios encargado de la persistencia de datos.
   */
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Ejecuta el caso de uso para crear un usuario.
   * Cifra la contraseña del usuario antes de delegar la creación al repositorio.
   * @async
   * @param {object} userData - Los datos del usuario a crear.
   * @param {string} userData.name - El nombre del usuario.
   * @param {string} userData.email - El correo electrónico del usuario.
   * @param {string} userData.password - La contraseña del usuario (se convertirá en hash).
   * @param {string} userData.status - El estado del usuario.
   * @returns {Promise<object>} Una promesa que se resuelve con el objeto del usuario creado.
   */
  async execute(userData) {
    // Genera el hash de la contraseña de forma asíncrona
    const hashedPassword = await bcrypt.hash(userData.password, 10); // 10 es el número de rondas de "sal"
    
    userData.password = hashedPassword;
    
    const newUser = await this.userRepository.create(userData); 
    
    return newUser;
  }
}