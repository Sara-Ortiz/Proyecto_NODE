import express from "express";
import compraRoutes from "../infrastucture/routes/compraRoutes.js";
import userRoutes from "../infrastucture/routes/userRoutes.js";
import clienteRoutes from "../infrastucture/routes/clienteRoutes.js";

/**
 * Módulo principal de la aplicación que configura el servidor Express.
 * @module server
 */

const app = express();

/**
 * Configuración de Express para el manejo de JSON en las solicitudes.
 * @description Habilita el middleware de Express para parsear los cuerpos de las solicitudes en formato JSON.
 */
app.use(express.json());

/**
 * Configuración de las rutas de la API.
 * @description Se asignan las rutas a sus respectivos controladores.
 */
app.use("/", compraRoutes);
app.use("/", userRoutes);
app.use("/", clienteRoutes);

export default app;