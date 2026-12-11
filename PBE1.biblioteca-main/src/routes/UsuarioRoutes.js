// Define os endereços (URLs) da API para usuários: deixa aberto o cadastro e o login,
// e protege a listagem de usuários exigindo que o acesso tenha um token válido.
import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController.js";
import { verificarToken } from "../middlewares/authMiddleware.js";

const router = Router();
const controller = new UsuarioController();

router.post("/usuarios", (req, res) => controller.cadastrar(req, res));
router.post("/login", (req, res) => controller.login(req, res));
router.get("/usuarios", verificarToken, (req, res) => controller.listar(req, res));

export default router;