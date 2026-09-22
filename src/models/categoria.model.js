const mongoose = require("mongoose");

const categoriaSchema = require("./schemas/categoria.schema");

const Categoria = mongoose.model("Categoria", categoriaSchema);

module.exports = Categoria;

// const categorias = [
//     {
//         id: 1,
//         nombre: "Casual",
//         descripcion: "Outfits para uso cotidiano"
//     },
//     {
//         id: 2,
//         nombre: "Formal",
//         descripcion: "Outfits para ocasiones formales"
//     },
//     {
//         id: 3,
//         nombre: "Deportivo",
//         descripcion: "Outfits deportivos o cómodos"
//     },
//     {
//         id: 4,
//         nombre: "Fiesta",
//         descripcion: "Outfits para fiestas y eventos"
//     }
// ];

// const getCategorias = () => categorias;

// const createCategoria = (nombre, descripcion) => {
//     const lastCategoria = categorias[categorias.length - 1]
//     const newCategoria = {
//         nombre,
//         descripcion: descripcion || null
//     }
//     if (lastCategoria) {
//         newCategoria.id = lastCategoria.id + 1;
//     } else {
//         newCategoria.id = 1;
//     }

//     categorias.push(newCategoria);
//     return newCategoria;
// };

// const findCategoria = (id) => {
//     const categoria = categorias.find((categoria) => categoria.id == id)
//     return categoria;
// };

// const deleteCategoria = (id) => {
//     const indexToBeDeleted = categorias.findIndex((cat) => cat.id == id);

//     if (indexToBeDeleted === -1) {
//         return false;
//     }

//     categorias.splice(indexToBeDeleted, 1);
//     return true;
// };

// const updateCategoria = (id, body) => {
//     const index = categorias.findIndex((cat) => cat.id == id);

//     if (index === -1) {
//         return undefined;
//     }

//     categorias[index] = { ...categorias[index], ...body };

//     return categorias[index];
// };
