const jwt = require("jsonwebtoken");
const {
  findUserByUsername,
  saveUser,
  findUserByEmail,
} = require("../repositories/user.repository");
const { isValidPassword } = require("../utils/validatePassword");

const postAuthLogin = async (req, res) => {
  const { body } = req;
  const { username, password } = body;
  const user = await findUserByUsername(username);

  if (!user) {
    res.status(400).json({ message: "Usuario no existente" });
    return;
  }

  const isValidPass = await isValidPassword(password, user.password);

  if (!isValidPass) {
    res.status(401).json({ message: "Credenciales invalidas" });
    return;
  }

  const userId = user._id.toString();

  const token = jwt.sign(
    { id: userId, username: user.username, rol: user.rol },
    process.env.AUTH_SECRET_KEY,
    { expiresIn: "1h" },
  );
  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      plan: user.plan,
      rol: user.rol,
      active: user.active,
    },
  });
};

const postAuthSignup = async (req, res) => {
  const { body } = req;
  const { username, name, email, password } = body;

  const user = await findUserByUsername(username);
  const userEmail = await findUserByEmail(email);

  if (user) {
    return res.status(400).json({ message: "Nombre de usuario ya en uso" });
  }

  if (userEmail) {
    return res.status(400).json({ message: "Email ya registrado" });
  }

  try {
    await saveUser(name, username, email, password);
    res.status(201).json({ message: "Usuario creado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Ocurrió un error" });
  }
};

module.exports = {
  postAuthLogin,
  postAuthSignup,
};
