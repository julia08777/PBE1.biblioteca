// Define os endereços (URLs) da API para livros: libera a consulta para qualquer pessoa
// e exige login (token) para cadastrar, editar ou apagar, além de receber a foto da capa.
import { Router } from "express";
import { LivroController } from "../controllers/LivroController.js";
import { verificarToken } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = Router();
const controller = new LivroController();

router.get("/livros", (req, res) => controller.listar(req, res));
router.get("/livros/:id", (req, res) => controller.buscarPorId(req, res));
router.post("/livros", verificarToken, upload.single("capa"), (req, res) => controller.cadastrar(req, res));
router.put("/livros/:id", verificarToken, upload.single("capa"), (req, res) => controller.atualizar(req, res));
router.delete("/livros/:id", verificarToken, (req, res) => controller.deletar(req, res));

export default router;