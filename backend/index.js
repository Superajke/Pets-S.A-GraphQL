// backend/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./graphql/typeDefs.js";
import { resolvers } from "./graphql/resolvers.js";
import mainRouter from "./routes/main.routes.js";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";

dotenv.config();
const PORT = process.env.PORT || 3000;

// GraphQL con Apollo Standalone ¿
const gqlServer = new ApolloServer({
  typeDefs,
  resolvers,
  plugins: [],
});

const { url } = await startStandaloneServer(gqlServer, {
  listen: { port: 4000 },
  context: async ({ req, res }) => {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return {};
  },
});
console.log(`GraphQL listo en: ${url}`);

// REST Express
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use("/api/v1", mainRouter);

app.listen(PORT);
console.log(`REST API lista en: http://localhost:${PORT}/api/v1`);