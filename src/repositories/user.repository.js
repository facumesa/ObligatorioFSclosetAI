const User = require("../models/user.model");

const findUserByUsername = async (username) => {
    return await User.findOne({username:username});
}

module.exports = {
    findUserByUsername
}

