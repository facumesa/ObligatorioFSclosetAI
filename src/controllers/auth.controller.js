const jwt = require("jsonwebtoken");
const { findUserByUsername } = require("../repositories/user.repository")
const { isValidPassword } = require("../utils/validatePassword")

const postAuthLogin = async (req, res) => {
    const { body } = req;
    const { username, password } = body;
    const user = await findUserByUsername(username);

    if (!user) {
        res.status(400).json({ message: "Usuario no existente" });
        return;
    }

    const isValidPass = await isValidPassword(password, user.password)

    if (!isValidPass) {
        res.status(401).json({ message: "Credenciales invalidas" });
        return;
    }

    const userId = user._id.toString();

    const token = jwt.sign({ id: userId, username: user.username },
        process.env.AUTH_SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
}

const postAuthSignup = async (req, res) => {
    const { body } = req;
    const { username, name, email, password } = body;

    if (findUserByUsername(username)) {
        res.status(400).json({
            message: "Nombre de usuario ya en uso"
        });
        return;
    } else {
        res.status(201).json({message: "Usuario creado correctamente", id: userId})
    }

}

module.exports = {
    postAuthLogin,
    postAuthSignup
}