import express from "express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";
import cors from "cors";
import { prisma } from "./src/db.js";
//routes
import auth from "./src/routes/auth.js";
import users from "./src/routes/users.js";

dotenv.config();

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "42 Chess Club",
      version: "1.0.0",
      description: "API for our 42Chess club",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/users", users);
app.use("/auth", auth);

app.get("/", async function (req, res) {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.json(error);
  }
});
