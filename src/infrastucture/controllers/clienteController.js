import CreateCliente from "../../application/use-cases/clientes/CreateCliente.js"
import GetClientes from "../../application/use-cases/clientes/GetClientes.js"
import GetClienteById from "../../application/use-cases/clientes/GetClienteById.js"
import UpdateCliente from "../../application/use-cases/clientes/UpdateCliente.js"
import DeleteCliente from "../../application/use-cases/clientes/DeleteCliente.js"

import ClienteRepositoryMongo from "../repositories/ClienteRepositoryMongo.js";

const clienteRepository = new ClienteRepositoryMongo();

/**
 * Controlador para crear un nuevo cliente.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const createCliente = async (req, res) => {
    try {
        const createCliente = new CreateCliente(clienteRepository);
        const cliente = await createCliente.execute(req.body); //ejecutamos el usecase para crear el usuario
        res.status(201).json(cliente);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para obtener todos los clientes.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const getClientes = async (req, res) => {
    try {
        const getClientes = new GetClientes(clienteRepository);
        const clientes = await getClientes.execute();
        res.status(200).json(clientes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para obtener un cliente por su ID.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const getClienteById = async (req, res) => {
    try {
        const getClienteById = new GetClienteById(clienteRepository);
        const cliente = await getClienteById.execute(req.params.id);
        res.status(200).json(cliente);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para actualizar un cliente existente.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const updateCliente = async (req, res) => {
    try {
        const updateCliente = new UpdateCliente(clienteRepository);
        const clienteActualizado = await updateCliente.execute(req.params.id, req.body);

        if (!clienteActualizado) {
            // Si el resultado es null, significa que el ID no se encontró
            return res.status(404).json({ error: "Cliente no encontrado" });
        }

        // Si se actualizó correctamente, respondemos con el objeto actualizado
        res.status(200).json(clienteActualizado);
    } catch (err) {
        // Si da error, mensaje 500
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para eliminar un cliente por su ID.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const deleteCliente = async (req, res) => {
    try {
        const deleteCliente = new DeleteCliente(clienteRepository);
        const eliminado = await deleteCliente.execute(req.params.id);

        if (!eliminado) {
            // Si el Cliente no se encontró, responde con 404
            return res.status(404).json({ message: "Cliente no encontrada o ya eliminada" });
        }

        // Si la eliminación fue exitosa, responde con 204 No Content
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};