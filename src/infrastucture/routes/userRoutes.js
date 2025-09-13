import { Router } from "express";
import { createUser, getUsers, getUsersById, updateUser, deleteUser } from "../controllers/userController.js";

const router = Router();

/**
 * @swagger
 * tags:
 * name: Usuarios
 * description: API para la gestión de usuarios
 */

/**
 * @swagger
 * /users:
 * post:
 * summary: Crea un nuevo usuario.
 * tags: [Usuarios]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * name:
 * type: string
 * email:
 * type: string
 * password:
 * type: string
 * status:
 * type: boolean
 * example:
 * name: "Luna Llena"
 * email: "luna.llena@ejemplo.com"
 * password: "miPasswordSeguro"
 * status: true
 * responses:
 * 201:
 * description: El usuario fue creado exitosamente.
 * 500:
 * description: Error del servidor.
 */
router.post("/users", createUser);

/**
 * @swagger
 * /users:
 * get:
 * summary: Obtiene la lista de todos los usuarios.
 * tags: [Usuarios]
 * responses:
 * 200:
 * description: Lista de usuarios obtenida exitosamente.
 * 500:
 * description: Error del servidor.
 */
router.get("/users", getUsers);

/**
 * @swagger
 * /users/{id}:
 * get:
 * summary: Obtiene un usuario por su ID.
 * tags: [Usuarios]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del usuario a obtener.
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Usuario encontrado exitosamente.
 * 404:
 * description: Usuario no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.get("/users/:id", getUsersById);

/**
 * @swagger
 * /users/{id}:
 * put:
 * summary: Actualiza un usuario por su ID.
 * tags: [Usuarios]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del usuario a actualizar.
 * schema:
 * type: string
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * name:
 * type: string
 * email:
 * type: string
 * status:
 * type: boolean
 * example:
 * name: "Luna Llena Actualizada"
 * status: false
 * responses:
 * 200:
 * description: Usuario actualizado exitosamente.
 * 404:
 * description: Usuario no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.put("/users/:id", updateUser);

/**
 * @swagger
 * /users/{id}:
 * delete:
 * summary: Elimina un usuario por su ID.
 * tags: [Usuarios]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del usuario a eliminar.
 * schema:
 * type: string
 * responses:
 * 204:
 * description: Usuario eliminado exitosamente.
 * 404:
 * description: Usuario no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.delete("/users/:id", deleteUser);

export default router;