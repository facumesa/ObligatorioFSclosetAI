const obtenerDescripcionClima = (codigo) => {
    if (codigo === 0) {
        return "Despejado";
    }

    if (codigo === 1) {
        return "Mayormente despejado";
    }

    if (codigo === 2) {
        return "Parcialmente nublado";
    }

    if (codigo === 3) {
        return "Nublado";
    }

    if ([45, 48].includes(codigo)) {
        return "Niebla";
    }

    if ([51, 53, 55].includes(codigo)) {
        return "Llovizna";
    }

    if ([56, 57].includes(codigo)) {
        return "Llovizna helada";
    }

    if ([61, 63, 65].includes(codigo)) {
        return "Lluvia";
    }

    if ([66, 67].includes(codigo)) {
        return "Lluvia helada";
    }

    if ([71, 73, 75, 77].includes(codigo)) {
        return "Nieve";
    }

    if ([80, 81, 82].includes(codigo)) {
        return "Chaparrones";
    }

    if ([85, 86].includes(codigo)) {
        return "Chaparrones de nieve";
    }

    if (codigo === 95) {
        return "Tormenta";
    }

    if ([96, 99].includes(codigo)) {
        return "Tormenta con granizo";
    }

    return "Clima desconocido";
};

module.exports = { obtenerDescripcionClima };