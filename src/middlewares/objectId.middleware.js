const mongoose = require("mongoose");

const objectIdMiddleware = (req, res, next) => {

    const id = req.params.id;

    if(mongoose.Types.ObjectId.isValid(id)){
        next();
    }else{
        return res.status(400).json({ message: 'Id inválido' });
    }

};

module.exports = objectIdMiddleware;