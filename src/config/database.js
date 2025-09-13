import mongoose from "mongoose";

/**
 * Establece una conexión asíncrona a la base de datos de MongoDB.
 *
 * Esta función se conecta a la base de datos utilizando la URI de conexión
 * definida en las variables de entorno (`process.env.MONGO_URI`).
 * Configura el nuevo parser de URL y el motor de monitoreo de servidores
 * para evitar advertencias de mongoose. Si la conexión es exitosa,
 * muestra un mensaje en la consola; si falla, registra el error y
 * termina la ejecución de la aplicación.
 *
 * @async
 * @function connectDB
 * @returns {Promise<void>} Una promesa que se resuelve cuando la conexión a la base de datos es exitosa.
 * @throws {Error} Si la conexión a la base de datos falla, se lanza un error y el proceso de la aplicación se cierra.
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true, // Nuevo parser de URL de MongoDB
      useUnifiedTopology: true // Nuevo motor de monitoreo de servidores
    });
    console.log(" Conectado a MongoDB");
  } catch (err) {
    console.error(" Error de conexión:", err);
    process.exit(1); // Finaliza la ejecución si falla la conexión
  }
};

export default connectDB; // Exporta la función para reutilizarla en otros archivos

