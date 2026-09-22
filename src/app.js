require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const app = express();

const publicRouter = require("./routes/public.router");
const privateRouter = require("./routes/private.router");
const authRouter = require("./routes/auth.router");
const { generalLimiter } = require("./middlewares/rateLimit.middleware");
const authMiddleWare = require("./middlewares/auth.middleware");


app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use(generalLimiter);

app.use("/", publicRouter);

app.use("/v1/auth", authRouter)

app.use(authMiddleWare);

//Private
app.use("/v1", privateRouter)

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Listen & serve PORT: ${PORT}`);
});