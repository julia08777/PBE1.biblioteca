// Arquivo principal que configura o servidor Express, libera a pasta de uploads,
// conecta as rotas de usuários e livros e inicia a API no ar.
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usuarioRoutes from "./routes/UsuarioRoutes.js";
import livroRoutes from "./routes/LivroRoutes.js";
import leitorRoutes from "./routes/LeitorRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api", usuarioRoutes);
app.use("/api", livroRoutes);
app.use("/api", leitorRoutes);

app.use((err, req, res, next) => {
  res.status(400).json({ erro: err.message });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});