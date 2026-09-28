const { getPrendas } = require("../repositories/prenda.repository");
const { buscarCiudad, obtenerClima } = require("../services/openmeteo.service");
const { askGeminiFlash } = require("../services/gemini.service");
const { obtenerDescripcionClima } = require("../utils/clima.util");

const generarRecomendacionController = async (req, res) => {

    // 1. Obtener userId desde req.user
    const { id: userId } = req.user;

    // 2. Obtener la ciudad
    const { ciudad, pais } = req.body;

    //3. Validaciones ciudad

    if (!ciudad) {
        return res.status(400).json({ message: "Ingrese una ciudad para el clima" });
    }

    if (!pais) {
        return res.status(400).json({ message: "Ingrese una codigo de país para el clima" });
    }


    try {

        // 4. Buscar las prendas del usuario
        const prendas = await getPrendas(userId);

        // 5. Si no tiene prendas → error
        if (prendas.length === 0) {
            return res.status(400).json({ message: "No tienes prendas para generar una recomendacion" });

        }
        // 6. Buscar la ciudad usando Open-Meteo
        // buscarCiudad(ciudad)
        const resultado = await buscarCiudad(ciudad, pais);


        // 7. Si Open-Meteo no encontró la ciudad → error
        if (!resultado.results || resultado.results.length === 0) {
            return res.status(400).json({ message: "Ingrese una ciudad válida" });

        }

        // 8. Obtener clima usando latitud/longitud
        const ubicacion = resultado.results[0];

        // ahora de ubicacion sacás latitude y longitude
        const lat = ubicacion.latitude;
        const lon = ubicacion.longitude;

        const clima = await obtenerClima(lat, lon)

        const descripcionClima = obtenerDescripcionClima(clima.current.weather_code);

        const sensacionT = clima.current.apparent_temperature;
        const climaActual = clima.current.temperature_2m;
        const precipitaciones = clima.current.precipitation

        let prendasTexto = "";

        for (let i = 0; i < prendas.length; i++) {
            prendasTexto +=
                "- Nombre: " + prendas[i].nombre +
                ", Tipo: " + prendas[i].tipo +
                ", Color: " + prendas[i].color +
                ", Temporada: " + prendas[i].temporada +
                "\n";
        }

        // 9. Construir prompt con clima + prendas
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
        // 10. Mandarlo a Gemini
        // 11. Devolver recomendación

    } catch (error) {
        return res.status(500).json({message : "Ha ocurrido un error"});
    }
};

module.exports = { generarRecomendacionController };