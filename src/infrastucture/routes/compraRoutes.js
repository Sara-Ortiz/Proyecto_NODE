import { Router } from "express";
import { createCompra, getCompras, getCompraById, updateCompra, deleteCompra } from "../controllers/compraController.js";

const router = Router();

/**
 * @swagger
 * tags:
 * name: Compras
 * description: API para la gestión de compras
 */

/**
 * @swagger
 * /compras:
 * post:
 * summary: Crea una nueva compra.
 * tags: [Compras]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * cliente:
 * type: string
 * telefono:
 * type: string
 * fecha:
 * type: string
 * format: date
 * items:
 * type: array
 * items:
 * type: object
 * properties:
 * producto:
 * type: string
 * cantidad:
 * type: number
 * precio:
 * type: number
 * domicilio:
 * type: boolean
 * direccion:
 * type: object
 * properties:
 * calle:
 * type: string
 * ciudad:
 * type: string
 * total:
 * type: number
 * responses:
 * 201:
 * description: La compra fue creada exitosamente.
 * 500:
 * description: Error del servidor.
 */
router.post("/compras", createCompra);

/**
 * @swagger
 * /compras:
 * get:
 * summary: Obtiene la lista de todas las compras.
 * tags: [Compras]
 * responses:
 * 200:
 * description: Lista de compras obtenida exitosamente.
 * 500:
 * description: Error del servidor.
 */
router.get("/compras", getCompras);

/**
 * @swagger
 * /compras/{id}:
 * get:
 * summary: Obtiene una compra por su ID.
 * tags: [Compras]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID de la compra a obtener.
 * schema:
 * type: string
 * responses:
 * 200:
 * description: Compra encontrada exitosamente.
 * 404:
 * description: Compra no encontrada.
 * 500:
 * description: Error del servidor.
 */
router.get("/compras/:id", getCompraById);

/**
 * @swagger
 * /compras/{id}:
 * put:
 * summary: Actualiza una compra por su ID.
 * tags: [Compras]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID de la compra a actualizar.
 * schema:
 * type: string
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * cliente:
 * type: string
 * telefono:
 * type: string
 * responses:
 * 200:
 * description: Compra actualizada exitosamente.
 * 404:
 * description: Compra no encontrada.
 * 500:
 * description: Error del servidor.
 */
router.put("/compras/:id", updateCompra);

/**
 * @swagger
 * /compras/{id}:
 * delete:
 * summary: Elimina una compra por su ID.
 * tags: [Compras]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * description: ID de la compra a eliminar.
 * schema:
 * type: string
 * responses:
 * 204:
 * description: Compra eliminada exitosamente.
 * 404:
 * description: Compra no encontrada.
 * 500:
 * description: Error del servidor.
 */
router.delete("/compras/:id", deleteCompra);

export default router;