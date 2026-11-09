
const axios = require("axios");

const MODEL = "gemini-3.5-flash-lite";

const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const askGeminiFlash = async (prompt, formatoJson = false) => {
    const API_KEY = process.env.GEMINI_API_KEY;

    const headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
    };

    const body = {
        contents: [
            {
                parts: [
                    {
                        text: prompt
                    }
                ]
            }
        ],
        generationConfig: {
            maxOutputTokens: 800,
            ...(formatoJson && {
                responseMimeType: "application/json"
            })
        }
    };

    const response = await axios.post(
        ENDPOINT,
        body,
        {
            headers,
            timeout: 15000
        }
    );

    return response.data;
};

module.exports = { askGeminiFlash };
