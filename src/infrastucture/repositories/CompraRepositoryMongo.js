import mongoose from "mongoose";

/**
 * Esquema de Mongoose para la entidad Compra.
 * Define la estructura y los tipos de datos de los documentos de compra en MongoDB.
 * @const {mongoose.Schema} CompraSchema
 */
const CompraSchema = new mongoose.Schema({
  cliente: String,
  telefono: String,
  fecha: Date,
  items: [{
    producto: String,
    cantidad: Number,
    precio: Number
  }],
  domicilio: Boolean,
  direccion: {
    calle: String,
    ciudad: String
  },
  total: Number
});

/**
 * Modelo de Mongoose para la colección de compras.
 * Proporciona una interfaz para interactuar con la base de datos MongoDB.
 * @const {mongoose.Model} CompraModel
 */
const CompraModel = mongoose.model("Compra", CompraSchema);

/**
 * Repositorio para la entidad Compra.
 * Implementa la lógica de acceso a datos para las operaciones CRUD
 * (Crear, Leer, Actualizar, Borrar) en la base de datos de MongoDB.
 * @class
 */
class CompraRepositoryMongo {

  /**
   * Crea una nueva compra en la base de datos.
   * @async
   * @param {object} compraData - Los datos de la compra a crear.
   * @returns {Promise<object>} Una promesa que se resuelve con el documento de la compra creada.
   */
  async create(compraData) {
    const compra = new CompraModel(compraData);
    return await compra.save();
  }

  /**
   * Encuentra y retorna todas las compras de la base de datos.
   * @async
   * @returns {Promise<Array<object>>} Una promesa que se resuelve con un arreglo de documentos de compra.
   */
  async findAll() {
    return await CompraModel.find();
  }

  /**
   * Encuentra y retorna una compra por su ID.
   * @async
   * @param {string} id - El ID de la compra a buscar.
   * @returns {Promise<object|null>} Una promesa que se resuelve con el documento de la compra o `null` si no se encuentra.
   */
  async findById(id) {
    return await CompraModel.findById(id);
  }

  /**
   * Actualiza una compra existente por su ID.
   * @async
   * @param {string} id - El ID de la compra a actualizar.
   * @param {object} compraData - Los datos a actualizar en la compra.
   * @returns {Promise<object|null>} Una promesa que se resuelve con el documento de la compra actualizado o `null` si no se encuentra.
   */
  async update(id, compraData) {
    return await CompraModel.findByIdAndUpdate(id, compraData, {
      new: true
    });
  }

  /**
   * Elimina una compra por su ID.
   * @async
   * @param {string} id - El ID de la compra a eliminar.
   * @returns {Promise<object|null>} Una promesa que se resuelve con el documento de la compra eliminado o `null` si no se encuentra.
   */
  async delete(id) {
    return await CompraModel.findByIdAndDelete(id);
  }
}

export default CompraRepositoryMongo;