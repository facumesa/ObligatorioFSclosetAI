const adminMiddleware = (req, res, next) => {
    const rol = req.user.rol;
    if (rol === "Administrador") {
        next();
    } else {
        return res.status(403).json({ message: 'Acceso no autorizado' });
    }

};

module.exports = adminMiddleware;