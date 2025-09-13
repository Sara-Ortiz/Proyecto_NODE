import { Router } from "express";
import { createCliente, getClientes, getClienteById, updateCliente, deleteCliente } from "../controllers/clienteController.js";

const router = Router();

/**
 * @swagger
 * /clientes:
 * post:
 * summary: Crea un nuevo cliente.
 * tags: [Clientes]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * documento:
 * type: number
 * nombre:
 * type: string
 * email:
 * type: string
 * whatsapp:
 * type: number
 * example:
 * documento: 123456789
 * nombre: "Juan Pérez"
 * email: "juan.perez@example.com"
 * whatsapp: 3001234567
 * responses:
 * 201:
 * description: El cliente fue creado exitosamente.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Cliente'
 * 500:
 * description: Error del servidor.
 */
router.post("/clientes", createCliente);

/**
 * @swagger
 * /clientes:
 * get:
 * summary: Obtiene la lista de todos los clientes.
 * tags: [Clientes]
 * responses:
 * 200:
 * description: Lista de clientes obtenida exitosamente.
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/Cliente'
 * 500:
 * description: Error del servidor.
 */
router.get("/clientes", getClientes);

/**
 * @swagger
 * /clientes/{id}:
 * get:
 * summary: Obtiene un cliente por su ID.
 * tags: [Clientes]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del cliente a obtener.
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Cliente encontrado exitosamente.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Cliente'
 * 404:
 * description: Cliente no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.get("/clientes/:id", getClienteById);

/**
 * @swagger
 * /clientes/{id}:
 * put:
 * summary: Actualiza un cliente por su ID.
 * tags: [Clientes]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del cliente a actualizar.
 * schema:
 * type: string
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * nombre:
 * type: string
 * email:
 * type: string
 * whatsapp:
 * type: number
 * example:
 * nombre: "Juan Pérez Actualizado"
 * email: "juan.actualizado@example.com"
 * responses:
 * 200:
 * description: Cliente actualizado exitosamente.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Cliente'
 * 404:
 * description: Cliente no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.put("/clientes/:id", updateCliente);

/**
 * @swagger
 * /clientes/{id}:
 * delete:
 * summary: Elimina un cliente por su ID.
 * tags: [Clientes]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID del cliente a eliminar.
 * schema:
 * type: string
 * responses:
 * 204:
 * description: Cliente eliminado exitosamente.
 * 404:
 * description: Cliente no encontrado.
 * 500:
 * description: Error del servidor.
 */
router.delete("/clientes/:id", deleteCliente);

export default router;