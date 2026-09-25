const mongoose = require("mongoose");
const dns = require("node:dns");

// const connectMongoDB = async () => {
//     const MONGODB_CONNECTION_STRING = "mongodb+srv://mauronacimento777_db_user:szZ4ag3StueE7sM6@cluster0.fhyhnl1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
//     const MONGODB_DATABASE_NAME = "";
//     const MONGODB_CONNECTION_TIMEOUT = process.env.MONGODB_CONNECTION_TIMEOUT;

//     try {
//         await mongoose.connect(`${MONGODB_CONNECTION_STRING}`,{
//             serverSelectionTimeoutMS:MONGODB_CONNECTION_TIMEOUT,
//             dbName: MONGODB_DATABASE_NAME
//         });
//         console.log("Conexion a mongo db establecida correctamente");
//     } catch (error) {
//         console.error("Ocurrio un error al conectarse a MongoDB", error);
//     }
// };

// (async () => {
//     await connectMongoDB();
// })()

const connectMongoDB = async () => {

    const MONGODB_CONNECTION_STRING = process.env.MONGODB_CONNECTION_STRING;
    const MONGODB_DATABASE_NAME = process.env.MONGODB_DATABASE_NAME;
    const MONGODB_CONNECTION_TIMEOUT = process.env.MONGODB_CONNECTION_TIMEOUT;

    try {
        dns.setServers(["8.8.8.8"]);
        await mongoose.connect(`${MONGODB_CONNECTION_STRING}/${MONGODB_DATABASE_NAME}`, {
            serverSelectionTimeoutMS:MONGODB_CONNECTION_TIMEOUT
        })
        console.log("Base conectada:", mongoose.connection.name);
        console.log("Conexión a MongoDB establecida correctamente");
        
    } catch (error) {
        console.error("Ocurrio un error al conectarse a MongoDB", error);
        
    }
}

module.exports = connectMongoDB;