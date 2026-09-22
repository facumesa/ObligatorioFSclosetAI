const mongoose = require("mongoose");

const outfitSchema = require("./schemas/outfit.schema");

const Outfit = mongoose.model("Outfit", outfitSchema);

module.exports = Outfit;

// const outfits = [
//     {
//         id: 1,
//         nombre: "Look para facultad",
//         descripcion: "Cómodo y abrigado para días fríos",
//         temporada: "Invierno",
//         categoriaId: 1,
//         prendas: [2, 3],
//         favorito: false,
//         userId: 1
//     },
//     {
//         id: 2,
//         nombre: "Look de verano",
//         descripcion: "Outfit fresco para días de calor",
//         temporada: "Verano",
//         categoriaId: 1,
//         prendas: [1],
//         favorito: true,
//         userId: 1
//     },
//     {
//         id: 3,
//         nombre: "Look para fiesta",
//         descripcion: null,
//         temporada: "Verano",
//         categoriaId: 4,
//         prendas: [4],
//         favorito: true,
//         userId: 2
//     }
// ];

// const getOutfits = (userId) => outfits.filter(o => (o.userId == userId));

// const getOutfitsPaginated = (userId, page, limit) => {
//     // 1) outfits del usuario
//     const userOutfits = outfits.filter((o) => o.userId == userId);

//     // 2) Cuantas tareas tiene en total y cuantas paginas se obtienen con el limite definido
//     const total = userOutfits.length;
//     const totalPages = Math.ceil(total / limit)

//     // 3) offset => cuantas tareas nos saltamos antes de esta pagina
//     const start = (page - 1) * limit;
//     const end = start + limit;

//     // 4)Cortar solo lo que es de la pagina pedida
//     const data = userOutfits.slice(start, end);

//     // 5)devolver la informacion
//     return {
//         data,
//         page,
//         limit,
//         total,
//         totalPages
//     }
// }

// const findOutfit = (id, userId) =>
//     outfits.find((o) => o.id == id && o.userId == userId);

// const createOutfit = (nombre, descripcion, temporada, categoriaId, prendas, favorito, userId) => {
//     const lastOutfit = outfits[outfits.length - 1];
//     const newOutfit = {
//         nombre,
//         descripcion: descripcion || null,
//         temporada,
//         categoriaId,
//         prendas,
//         favorito,
//         userId
//     };

//     if (lastOutfit) {
//         newOutfit.id = lastOutfit.id + 1;
//     } else {
//         newOutfit.id = 1;
//     }

//     outfits.push(newOutfit);
//     return newOutfit;
// }

// const deleteOutfit = (id, userId) => {
//     const indexToBeDeleted = outfits.findIndex(
//         (outfit) => outfit.id == id && outfit.userId == userId
//     );

//     if (indexToBeDeleted === -1) {
//         return false;
//     }

//     outfits.splice(indexToBeDeleted, 1);

//     return true;
// };


// const updateOutfit = (id, body, userId) => {
//     const index = outfits.findIndex(
//         (outfit) => outfit.id == id && outfit.userId == userId
//     );

//     if (index === -1) {
//         return undefined;
//     }

//     outfits[index] = {
//         ...outfits[index],
//         ...body
//     };

//     return outfits[index];
// };