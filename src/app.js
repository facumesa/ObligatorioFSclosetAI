require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const app = express();

const { generalLimiter } = require("./middlewares/rateLimit.middleware");
const authMiddleWare = require("./middlewares/auth.middleware");
const dbMiddleware = require("./middlewares/db.middleware");

const publicRouter = require("./routes/public.router");
const privateRouter = require("./routes/private.router");
const authRouter = require("./routes/auth.router");
const uploadsRouter = require("./routes/uploads.router");
const iaRouter = require("./routes/ia.router");

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use(generalLimiter);

app.use("/", publicRouter);

app.use(dbMiddleware);

app.use("/v1/auth", authRouter);

app.use(authMiddleWare);

//Private
app.use("/v1", privateRouter);

app.use("/v1/uploads", uploadsRouter);

app.use("/v1/ai", iaRouter);

app.use((err, req, res, next) => {
  console.error("Error no controlado: ", err);
  res.status(err.status || 500).json({message: "Error interno del servidor"})
})

module.exports = app;

if (require.main == module) {
  const PORT = process.env.PORT;
  app.listen(PORT, () => {
    console.log(`Listen & serve PORT: ${PORT}`);
  });
}
