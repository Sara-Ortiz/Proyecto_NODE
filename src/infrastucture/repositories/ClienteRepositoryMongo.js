import mongoose from "mongoose";

/**
 * Esquema de Mongoose para la entidad Cliente.
 * Define la estructura y los tipos de datos de los documentos de cliente en MongoDB.
 * @const {mongoose.Schema} ClienteSchema
 */
const ClienteSchema = new mongoose.Schema({
    documento: Number,
    nombre: String,
    email: String,
    whatsapp: Number,
});

/**
 * Modelo de Mongoose para la colección de clientes.
 * Proporciona una interfaz para interactuar con la base de datos MongoDB.
 * @const {mongoose.Model} ClienteModel
 */
const ClienteModel = mongoose.model("Cliente", ClienteSchema);

/**
 * Repositorio para la entidad Cliente.
 * Implementa la lógica de acceso a datos para las operaciones CRUD
 * (Crear, Leer, Actualizar, Borrar) en la base de datos de MongoDB.
 * @class
 */
class ClienteRepositoryMongo {

    /**
     * Crea un nuevo cliente en la base de datos.
     * @async
     * @param {object} clienteData - Los datos del cliente a crear.
     * @returns {Promise<object>} Una promesa que se resuelve con el documento del cliente creado.
     */
    async create(clienteData) {
        const cliente = new ClienteModel(clienteData);
        return await cliente.save();
    }

    /**
     * Encuentra y retorna todos los clientes de la base de datos.
     * @async
     * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de documentos de cliente.
     */
    async findAll() {
        return await ClienteModel.find();
    }

    /**
     * Encuentra y retorna un cliente por su ID.
     * @async
     * @param {string} id - El ID del cliente a buscar.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del cliente o `null` si no se encuentra.
     */
    async findById(id) {
        return await ClienteModel.findById(id);
    }

    /**
     * Actualiza un cliente existente por su ID.
     * @async
     * @param {string} id - El ID del cliente a actualizar.
     * @param {object} clienteData - Los datos a actualizar en el cliente.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del cliente actualizado o `null` si no se encuentra.
     */
    async update(id, clienteData) {
        return await ClienteModel.findByIdAndUpdate(id, clienteData, { new: true });
    }

    /**
     * Elimina un cliente por su ID.
     * @async
     * @param {string} id - El ID del cliente a eliminar.
     * @returns {Promise<object|null>} Una promesa que se resuelve con el documento del cliente eliminado o `null` si no se encuentra.
     */
    async delete(id) {
        return await ClienteModel.findByIdAndDelete(id);
    }
};

export default ClienteRepositoryMongo;