const mongoose = require("mongoose");
const prendasSchema = require("./schemas/prendas.schema");

const Prenda = mongoose.model("Prenda", prendasSchema);

module.exports = Prenda;

// const prendas = [
//     {
//         id: 1,
//         nombre: "Remera blanca",
//         tipo: "Remera",
//         color: "Blanco",
//         temporada: "Verano",
//         imagen: "remera-blanca.jpg",
//         marca: "Zara",
//         descripcion: "Remera básica de algodón",
//         userId: 1
//     },
//     {
//         id: 2,
//         nombre: "Jean azul",
//         tipo: "Vaquero",
//         color: "Azul",
//         temporada: "Cualquiera",
//         imagen: "jean-azul.jpg",
//         marca: "Levis",
//         descripcion: "Jean azul clásico",
//         userId: 1
//     },
//     {
//         id: 3,
//         nombre: "Campera negra",
//         tipo: "Campera",
//         color: "Negro",
//         temporada: "Invierno",
//         imagen: "campera-negra.jpg",
//         marca: "Nike",
//         descripcion: "Campera negra abrigada",
//         userId: 1
//     },

//     {
//         id: 4,
//         nombre: "Vestido rojo",
//         tipo: "Vestido",
//         color: "Rojo",
//         temporada: "Verano",
//         imagen: "vestido-rojo.jpg",
//         marca: "H&M",
//         descripcion: "Vestido rojo corto",
//         userId: 2
//     },
//     {
//         id: 5,
//         nombre: "Buzo gris",
//         tipo: "Buzo",
//         color: "Gris",
//         temporada: "Invierno",
//         imagen: "buzo-gris.jpg",
//         marca: "Adidas",
//         descripcion: "Buzo deportivo gris",
//         userId: 2
//     },

//     {
//         id: 6,
//         nombre: "Camisa beige",
//         tipo: "Camisa",
//         color: "Beige",
//         temporada: "Otoño",
//         imagen: "camisa-beige.jpg",
//         marca: null,
//         descripcion: "Camisa casual",
//         userId: 3
//     },
//     {
//         id: 7,
//         nombre: "Botas negras",
//         tipo: "Calzado",
//         color: "Negro",
//         temporada: "Invierno",
//         imagen: "botas-negras.jpg",
//         marca: null,
//         descripcion: null,
//         userId: 3
//     }
// ];

// const getPrendas = (userId) => prendas.filter(p => (p.userId == userId));

// const findPrenda = (id, userId) =>
//     prendas.find((p) => p.id == id && p.userId == userId);

// const createPrenda = (nombre, tipo, color, temporada, imagen, marca, descripcion, userId) => {
//     const lastPrenda = prendas[prendas.length - 1];
//     const newPrenda = {
//         nombre,
//         tipo,
//         color,
//         temporada,
//         imagen,
//         marca: marca || null,
//         descripcion: descripcion || null,
//         userId
//     }
//     if (lastPrenda) {
//         newPrenda.id = lastPrenda.id + 1;
//     } else {
//         newPrenda.id = 1;
//     }
//     prendas.push(newPrenda);
//     return newPrenda;
// }


// const deletePrenda = (id, userId) => {
//     let indexToBeDeleted = prendas.findIndex((p) => p.id == id && p.userId == userId);
//     if (indexToBeDeleted === -1) return false;

//     prendas.splice(indexToBeDeleted, 1);
//     return true;
// }

// const updatePrenda = (id, body, userId) => {
//     const index = prendas.findIndex((p) => p.id == id && p.userId == userId);
//     if (index === -1) {
//         return undefined;
//     }
//     if (index >= 0) {
//         prendas[index] = { ...prendas[index], ...body }
//     }
//     return prendas[index];
// }

// module.exports = {
//     getPrendas,
//     findPrenda,
//     createPrenda,
//     deletePrenda,
//     updatePrenda
// }