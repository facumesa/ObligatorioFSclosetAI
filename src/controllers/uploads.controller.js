//Controller aislado funcionando
const cloudinary = require("../config/cloudinary.config");
const { uploadBufferToCloudinary } = require("../utils/cloudinary.util")

const uploadImage = async (req, res) => {
    try {
        if(!req.file){
            return res.status(400).json({error: "No se subió ningun archivo"});
        }

        const folder = req.body?.folder || "uploads";

        const result = await uploadBufferToCloudinary(cloudinary, req.file.buffer, {
            resource_type : "auto",
            folder
        });

        return res.json({url:result.secure_url, folder: result.folder})

    } catch (error) {
        console.error("Error al subir la imágen", error);
        return res.status(500).json({error: "Error al subir la imágen"})
    }
};

module.exports = { uploadImage };