import mongoose from "mongoose";

/**
 * Esquema de Mongoose para la entidad Usuario.
 * Define la estructura y los tipos de datos de los documentos de usuario en MongoDB.
 * @const {mongoose.Schema} UserSchema
 */
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    status: Boolean,
});

/**
 * Modelo de Mongoose para la colección de usuarios.
 * Proporciona una interfaz para interactuar con la base de datos MongoDB.
 * @const {mongoose.Model} UserModel
 */
const UserModel = mongoose.model("User", UserSchema); //creamos el modelo de la base de datos

/**
 * Repositorio para la entidad Usuario.
 * Implementa la lógica de acceso a datos para las operaciones CRUD
 * (Crear, Leer, Actualizar, Borrar) en la base de datos de MongoDB.
 * @class
 */
class UserRepositoryMongo {
    /**
     * Crea un nuevo usuario en la base de datos.
     * @async
     * @param {object} userData - Los datos del usuario a crear.
     * @returns {Promise<object>} Una promesa que se resuelve con el documento del usuario creado.
     */
    async create(userData) {
        const user = new UserModel(userData);
        return await user.save();
    }

    /**
     * Encuentra y retorna todos los usuarios de la base de datos.
     * @async
     * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de documentos de usuario.
     */
    async findAll() {
        return await UserModel.find();
    }

    /**
     * Encuentra y retorna un usuario por su ID.
     * @async
     * @param {string} id - El ID del usuario a buscar.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del usuario o `null` si no se encuentra.
     */
    async findById(id) {
        return await UserModel.findById(id);
    }

    /**
     * Actualiza un usuario existente por su ID.
     * @async
     * @param {string} id - El ID del usuario a actualizar.
     * @param {object} userData - Los datos a actualizar en el usuario.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del usuario actualizado o `null` si no se encuentra.
     */
    async update(id, userData) {
        return await UserModel.findByIdAndUpdate(id, userData, { new: true });
    }

    /**
     * Elimina un usuario por su ID.
     * @async
     * @param {string} id - El ID del usuario a eliminar.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del usuario eliminado o `null` si no se encuentra.
     */
    async delete(id) {
        return await UserModel.findByIdAndDelete(id);
    }
}

export default UserRepositoryMongo;