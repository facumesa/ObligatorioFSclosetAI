const { cambiarPlan, findUser } = require("../repositories/user.repository");

const cambiarPlanController = async (req, res) => {
    try {

        const user = await findUser(req.user.id);

        if (!user) {
            res.status(400).json({ message: "Usuario no existente" });
            return;
        }

        if (user.plan !== "Plus") {
            res.status(400).json({ message: "El usuario debe ser plan 'Plus' para cambiar de plan" });
            return;
        }

        await cambiarPlan(user._id);
        res.status(200).json({ message: "Ha cambiado de plan con éxito" })
    } catch (error) {
        res.status(500).json({ message: "Ocurrió un error al cambiar de plan" });

    }

}

module.exports = {cambiarPlanController};