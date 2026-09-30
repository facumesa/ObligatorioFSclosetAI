const mongoose = require("mongoose");
const dns = require("node:dns");

let connectionPromise = null;

const connectMongoDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    const MONGODB_CONNECTION_STRING = process.env.MONGODB_CONNECTION_STRING;
    const MONGODB_DATABASE_NAME = process.env.MONGODB_DATABASE_NAME;
    const MONGODB_CONNECTION_TIMEOUT = process.env.MONGODB_CONNECTION_TIMEOUT;

    dns.setServers(["8.8.8.8"]);
    connectionPromise = mongoose
      .connect(`${MONGODB_CONNECTION_STRING}/${MONGODB_DATABASE_NAME}`, {
        serverSelectionTimeoutMS: MONGODB_CONNECTION_TIMEOUT,
      })
      .then((conn) => {
        console.log("Conexión a MongoDB establecida correctamente");
        return conn;
      })
      .catch((error) => {
        console.error("Ocurrio un error al conectarse a MongoDB", error);
        connectionPromise = null;
        throw error;
      });
  }
      return connectionPromise;
};

module.exports = connectMongoDB;
