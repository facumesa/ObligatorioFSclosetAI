const { getPrendas } = require("../repositories/prenda.repository");
const { buscarCiudad, obtenerClima } = require("../services/openmeteo.service");
const { askGeminiFlash } = require("../services/gemini.service");
const { obtenerDescripcionClima } = require("../utils/clima.util");

const generarRecomendacionController = async (req, res) => {

    const { id: userId } = req.user;

    const { ciudad, pais } = req.body;

    if (!ciudad) {
        return res.status(400).json({ message: "Ingrese una ciudad para el clima" });
    }

    if (!pais) {
        return res.status(400).json({ message: "Ingrese una codigo de país para el clima" });
    }


    try {

        const prendas = await getPrendas(userId);

        if (prendas.length === 0) {
            return res.status(400).json({ message: "No tienes prendas para generar una recomendacion" });

        }

        const resultado = await buscarCiudad(ciudad, pais);

        if (!resultado.results || resultado.results.length === 0) {
            return res.status(400).json({ message: "Ingrese una ciudad válida" });

        }

        const ubicacion = resultado.results[0];
        const lat = ubicacion.latitude;
        const lon = ubicacion.longitude;

        const clima = await obtenerClima(lat, lon)

        const descripcionClima = obtenerDescripcionClima(clima.current.weather_code);

        //const precipitaciones = clima.current.precipitation
        //const sensacionT = clima.current.apparent_temperature;
        const climaActual = clima.current.temperature_2m;

        let prendasTexto = "";

        for (let i = 0; i < prendas.length; i++) {
            prendasTexto +=
                "- Nombre: " + prendas[i].nombre +
                ", Tipo: " + prendas[i].tipo +
                ", Color: " + prendas[i].color +
                ", Temporada: " + prendas[i].temporada +
                "\n";
        }

        const prompt = `Actúa como un asistente de moda profesional.
                        El clima actual es de ${climaActual}°C y está ${descripcionClima}

                        Prendas disponibles en el armario:
                        ${prendasTexto}

                        Recomienda un outfit ideal usando únicamente las prendas de la lista adaptándote al clima.`;

        let data;

        try {
            data = await askGeminiFlash(prompt);
        } catch (error) {
            return res.status(503).json({
                message: "El servicio de recomendaciones no está disponible en este momento. Intente nuevamente más tarde."
            });
        }

        const parts = data.candidates?.[0]?.content?.parts || [];
        const finalText = parts.find((p) => p.text)?.text || "";

        res.json({
            "recomendacion": finalText
        })

    } catch (error) {
        return res.status(500).json({message : "Ha ocurrido un error"});
    }
};

module.exports = { generarRecomendacionController };