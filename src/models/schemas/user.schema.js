const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{type: String, required:true},
    username:{type: String, required:true, unique:true},
    email:{type: String, required:true, unique:true},
    password:{type: String, required:true},
    plan:{type: String, enum: ["Plus", "Premium"]},
    rol:{type: String, enum:["Usuario", "Administrador"], default: "Usuario", required:true},
    active:{type: Boolean, default: true},
},
{
    timestamps:true
}
);

module.exports = userSchema;
