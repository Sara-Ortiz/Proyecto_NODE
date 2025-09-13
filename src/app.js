/**
 * @file app.js
 * @description Este es el punto de entrada principal para la aplicación del servidor.
 * Se encarga de cargar las variables de entorno, establecer la conexión con la base de datos
 * y, una vez que la conexión es exitosa, iniciar el servidor Express.
 */
import "dotenv/config.js";

import connectDB from "./config/database.js";
import app from "./interfaces/server.js";

/**
 * Puerto en el que el servidor escuchará las solicitudes.
 * Si la variable de entorno PORT está definida, se usa, de lo contrario, se utiliza el puerto 3000.
 * @const {number} PORT
 */
const PORT = process.env.PORT || 3000;

/**
 * Conecta a la base de datos y, si la conexión es exitosa, inicia el servidor.
 * @function
 * @async
 */
connectDB().then(() => {
    /**
     * Inicia el servidor para que escuche en el puerto especificado.
     * @param {number} PORT - El puerto en el que el servidor se ejecutará.
     * @param {Function} callback - Una función que se ejecuta una vez que el servidor se ha iniciado.
     */
    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en el puerto: http://localhost:${PORT}`);
    });
});