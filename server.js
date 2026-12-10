import express from "express";
import cors from "cors";
import db from "./src/models/index.js";
import songRoutes from "./src/routes/song.routes.js";
import albumRoutes from "./src/routes/album.routes.js";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));



const corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));



db.sequelize.sync().then(() => {
  console.log("Banco de dados sincronizado.");
});


app.get("/", (req, res) => {
  res.json({ message: "Bem-vindo à API do Berrante Beats." });
});


app.use("/songs", songRoutes);
app.use("/albums", albumRoutes);




const PORT = process.env.PORT || 45678;

app.listen(PORT, () => {
  console.log(`Aplicação rodando na porta ${PORT}`);
});