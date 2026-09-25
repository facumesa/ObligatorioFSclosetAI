const User = require("../models/user.model");
const bcrypt = require("bcryptjs")

const findUserByUsername = async (username) => {
    return await User.findOne({username:username});
}

const findUserByEmail = async (email) => {
    return await User.findOne({email:email})
}

const saveUser = async (name, username, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
        name : name,
        username : username,
        email : email,
        password : hashedPassword,
        plan : "Plus"
    });

    const res = await newUser.save();
    return newUser.id;
}

const cambiarPlan = async (id) => {
    const user = await User.findOne({_id:id})

    if(user){
        user.plan = "Premium";

        await user.save();
    }

    return user;
}

const findUser = async (id) => {
    return await User.findOne({
        _id: id,
    });
};

module.exports = {
    findUserByUsername,
    saveUser,
    cambiarPlan,
    findUser,
    findUserByEmail
}

