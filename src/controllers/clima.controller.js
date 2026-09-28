//Controller aislado no conectado a endpoint
const { buscarCiudad } = require("../services/openmeteo.service")

const obtenerClimaController = async (req, res) => {
    const ciudad = req.query.ciudad;

    if (!ciudad) {
        return res.status(400).json({ message: "Ingrese una ciudad para el clima" });
    }

    try {
        const resultado = await buscarCiudad(ciudad);

        if (!resultado.results) {
            return res.status(400).json({ message: "Ingrese una ciudad válida" });

        }
        
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Ha ocurrido un error:"});
        
    }

};

module.exports = { obtenerClimaController }