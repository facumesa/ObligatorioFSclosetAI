const { saveUser, findUserByUserName, isValidPassword } = require("../models/user.model")
const jwt = require("jsonwebtoken");

const postAuthLogin = async (req, res) => {
    const { body } = req;
    const { username, password } = body;
    const user = findUserByUserName(username);

    if (!user) {
        res.status(400).json({ message: "Usuario no existente" });
        return;
    }

    const isValidPass = await isValidPassword(password, user.password)

    if (!isValidPass) {
        res.status(401).json({ message: "Credenciales invalidas" });
        return;
    }

    const token = jwt.sign({ id: user.id, username: user.username },
        process.env.AUTH_SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
}

const postAuthSignup = async (req, res) => {
    const { body } = req;
    const { username, name, email, password } = body;

    if (findUserByUserName(username)) {
        res.status(400).json({
            message: "Nombre de usuario ya en uso"
        });
        return;
    }

    const user = await saveUser(name, username, email, password);

    res.status(201).json({
        message: "Usuario registrado exitosamente",
        id: user.id
    });
}

module.exports = {
    postAuthLogin,
    postAuthSignup
}