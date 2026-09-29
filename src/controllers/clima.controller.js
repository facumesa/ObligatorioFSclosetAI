const { buscarCiudad, obtenerClima } = require("../services/openmeteo.service");
const { obtenerDescripcionClima } = require("../utils/clima.util");

const obtenerClimaController = async (req, res) => {
    const { ciudad, pais, latitude, longitude } = req.query;

    try {
        let lat;
        let lon;
        let ciudadEncontrada = null;

        if (latitude && longitude) {
            lat = latitude;
            lon = longitude;

        } else if (ciudad && pais) {
            const resultado = await buscarCiudad(ciudad, pais);

            if (!resultado.results || resultado.results.length === 0) {
                return res.status(400).json({
                    message: "Ingrese una ciudad válida"
                });
            }

            ciudadEncontrada = resultado.results[0];

            lat = ciudadEncontrada.latitude;
            lon = ciudadEncontrada.longitude;

        } else {
            return res.status(400).json({
                message: "Debe ingresar ciudad y país o latitude y longitude"
            });
        }

        const clima = await obtenerClima(lat, lon);

        const descripcionClima = obtenerDescripcionClima(clima.current.weather_code);

        return res.status(200).json({
            ciudad: ciudadEncontrada?.name || null,
            pais: ciudadEncontrada?.country || null,
            clima: descripcionClima,
            temperatura: clima.current.temperature_2m,
            sensacionTermica: clima.current.apparent_temperature,
            precipitacion: clima.current.precipitation
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Ha ocurrido un error"
        });
    }
};

module.exports = { obtenerClimaController };