import express from "express";
import cors from "cors";
import songRoutes from "./src/routes/song.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/songs", songRoutes); 

app.listen(45678, () => {
  console.log(`Aplicação rodando na porta 45678`);
});