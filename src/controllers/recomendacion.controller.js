
const { getPrendas } = require("../repositories/prenda.repository");
const { buscarCiudad, obtenerClima } = require("../services/openmeteo.service");
const { askGeminiFlash } = require("../services/gemini.service");
const { obtenerDescripcionClima } = require("../utils/clima.util");

const generarRecomendacionController = async (req, res) => {
    const { id: userId } = req.user;
    const { ciudad, pais } = req.body;

    if (!ciudad || !pais) {
        return res.status(400).json({
            message: "Debe ingresar una ciudad y un código de país"
        });
    }

    try {
        const prendas = await getPrendas(userId);

        if (prendas.length === 0) {
            return res.status(400).json({
                message: "No tienes prendas para generar una recomendación"
            });
        }

        const resultado = await buscarCiudad(ciudad, pais);

        if (!resultado.results || resultado.results.length === 0) {
            return res.status(400).json({
                message: "Ingrese una ciudad válida"
            });
        }

        const ubicacion = resultado.results[0];

        const clima = await obtenerClima(
            ubicacion.latitude,
            ubicacion.longitude
        );

        const descripcionClima = obtenerDescripcionClima(
            clima.current.weather_code
        );

        const temperatura = clima.current.temperature_2m;

        // Incluimos el ID de cada prenda para identificarla.
        let prendasTexto = "";

        for (let i = 0; i < prendas.length; i++) {
            prendasTexto +=
                "- ID: " + prendas[i]._id.toString() +
                ", Nombre: " + prendas[i].nombre +
                ", Tipo: " + prendas[i].tipo +
                ", Color: " + prendas[i].color +
                ", Temporada: " + prendas[i].temporada +
                "\n";
        }

        const prompt = `
            Actúa como un estilista profesional.

            El clima actual en ${ubicacion.name} es de
            ${temperatura}°C y está ${descripcionClima}.

            Prendas disponibles:
            ${prendasTexto}

            Recomienda un outfit utilizando únicamente
            prendas de esta lista.

            Devuelve exclusivamente un objeto JSON
            con esta estructura:

            {
                "nombre": "Nombre del outfit",
                "descripcion": "Descripción breve",
                "temporada": "Cualquiera",
                "prendas": ["ID de prenda 1", "ID de prenda 2"],
                "explicacion": "Explicación de la recomendación"
            }

            Reglas:
            - Utiliza solamente IDs de la lista proporcionada.
            - No inventes prendas.
            - No repitas IDs.
            - Selecciona prendas que combinen entre sí.
            - Adapta la combinación al clima actual.
            - La temporada debe ser Verano, Otoño,
              Invierno, Primavera o Cualquiera.
            - No incluyas texto fuera del JSON.
        `;

        let data;

        try {
            data = await askGeminiFlash(prompt, true);
        } catch (error) {
            console.error("Error de Gemini:", error.message);

            return res.status(503).json({
                message: "El servicio de recomendaciones no está disponible en este momento."
            });
        }

        const parts = data.candidates?.[0]?.content?.parts || [];
        const texto = parts.map((parte) => parte.text || "").join("");

        let recomendacion;

        try {
            recomendacion = JSON.parse(texto);
        } catch (error) {
            return res.status(502).json({
                message: "Gemini no devolvió una recomendación válida"
            });
        }

        // Verificamos los IDs contra las prendas del usuario.
        const idsValidos = new Set(
            prendas.map((prenda) => prenda._id.toString())
        );

        const idsRecomendados = Array.isArray(recomendacion.prendas)
            ? recomendacion.prendas
            : [];

        const prendasValidas = [
            ...new Set(
                idsRecomendados.filter(
                    (id) => typeof id === "string" && idsValidos.has(id)
                )
            )
        ];

        const temporadasValidas = [
            "Verano",
            "Otoño",
            "Invierno",
            "Primavera",
            "Cualquiera"
        ];

        if (
            prendasValidas.length === 0 ||
            typeof recomendacion.nombre !== "string" ||
            !recomendacion.nombre.trim() ||
            typeof recomendacion.descripcion !== "string" ||
            typeof recomendacion.explicacion !== "string" ||
            !temporadasValidas.includes(recomendacion.temporada)
        ) {
            return res.status(502).json({
                message: "No se pudo generar una combinación válida"
            });
        }

        return res.status(200).json({
            recomendacion: {
                nombre: recomendacion.nombre,
                descripcion: recomendacion.descripcion,
                temporada: recomendacion.temporada,
                prendas: prendasValidas,
                explicacion: recomendacion.explicacion
            }
        });

    } catch (error) {
        console.error("Error al generar recomendación:", error);

        return res.status(500).json({
            message: "Ha ocurrido un error al generar la recomendación"
        });
    }
};

module.exports = { generarRecomendacionController };
