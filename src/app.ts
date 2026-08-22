import express from "express"
import cors from "cors"
import { configDotenv } from "dotenv"
import {globalMiddleware} from "./common/middlewares/globalMiddleware.js";
import {RegisterRoutes} from "./routes/routes.js";
import swaggerUi from "swagger-ui-express";
import fs from "fs";


const swaggerDocument = JSON.parse(
    fs.readFileSync("./src/swagger/swagger.json", "utf-8")
);


const app = express()
configDotenv()

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// Middleware de comportamentos globais
app.use(globalMiddleware)

// Registro automático de rotas
RegisterRoutes(app);


// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


const port = process.env.PORT || 2006

app.listen(port, ()=> console.log(`Running on: http://localhost:${port}/docs`))
