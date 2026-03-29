import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import routes from "./routes/index";
import AuthRoute from "./routes/auth";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", AuthRoute);
app.use("/api", routes);

export default app;
