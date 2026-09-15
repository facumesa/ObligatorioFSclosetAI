const express = require("express");
const authRouter = express.Router();
const { postAuthLogin, postAuthSignup } = require("../controllers/auth.controller")
const payloadMiddleWare = require("../middlewares/payload.middleware");
const { signupSchema, loginSchema } = require("../models/schemas/auth.schema");


authRouter.post("/signup", payloadMiddleWare(signupSchema) ,postAuthSignup);
authRouter.post("/login", payloadMiddleWare(loginSchema), postAuthLogin);


module.exports = authRouter;
