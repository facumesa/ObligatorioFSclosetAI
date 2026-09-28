const axios = require("axios");

const buscarCiudad = async (ciudad, pais) => {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&countryCode=${pais}`

    const response = await axios.get(url)

    return response.data;

};

const obtenerClima = async (latitude, longitude) => {

    // hacer axios.get al endpoint /v1/forecast
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,precipitation,weather_code`

    // pedir:
    // temperature_2m
    // apparent_temperature
    // precipitation
    // weather_code
    const response = await axios.get(url)
    return response.data

    // devolver response.data
};

module.exports = { buscarCiudad, obtenerClima }