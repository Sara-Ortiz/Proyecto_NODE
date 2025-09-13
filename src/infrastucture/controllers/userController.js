import CreateUser from "../../application/use-cases/usuarios/CreateUser.js";
import GetUsers from "../../application/use-cases/usuarios/GetUsers.js";
import GetUsersById from "../../application/use-cases/usuarios/GetUsersById.js";
import UpdateUser from "../../application/use-cases/usuarios/UpdateUser.js";
import DeleteUser from "../../application/use-cases/usuarios/DeleteUser.js";
import UserRepositoryMongo from "../repositories/UserRepositoryMongo.js";

const userRepository = new UserRepositoryMongo();

/**
 * Controlador para crear un nuevo usuario.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const createUser = async (req, res) => {
    try {
        const createUser = new CreateUser(userRepository);
        const user = await createUser.execute(req.body); //ejecutamos el usecase para crear el usuario
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para obtener todos los usuarios.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const getUsers = async (req, res) => {
    try {
        const getUsers = new GetUsers(userRepository);
        const users = await getUsers.execute();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para obtener un usuario por su ID.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const getUsersById = async (req, res) => {
    try {
        const getUsersById = new GetUsersById(userRepository);
        const user = await getUsersById.execute(req.params.id);
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para actualizar un usuario existente.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const updateUser = async (req, res) => {
    try {
        const updateUser = new UpdateUser(userRepository);
        const userActualizado = await updateUser.execute(req.params.id, req.body);

        if (!userActualizado) {
            // Si el resultado es null, significa que el ID no se encontró
            return res.status(404).json({ error: "User no encontrado" });
        }

        // Si se actualizó correctamente, respondemos con el objeto actualizado
        res.status(200).json(userActualizado);
    } catch (err) {
        // Si da error, mensaje 500
        res.status(500).json({ error: err.message });
    }
};

/**
 * Controlador para eliminar un usuario por su ID.
 * @async
 * @param {object} req - Objeto de solicitud de Express.
 * @param {object} res - Objeto de respuesta de Express.
 * @returns {Promise<void>}
 */
export const deleteUser = async (req, res) => {
    try {
        const deleteUser = new DeleteUser(userRepository);
        const eliminado = await deleteUser.execute(req.params.id);

        if (!eliminado) {
            // Si el user no se encontró, responde con 404
            return res.status(404).json({ message: "User no encontrada o ya eliminada" });
        }

        // Si la eliminación fue exitosa, responde con 204 No Content
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};