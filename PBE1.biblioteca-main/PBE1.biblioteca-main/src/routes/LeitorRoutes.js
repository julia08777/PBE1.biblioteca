import { Router } from 'express'
import { LeitorController } from '../controllers/LeitorController.js'
import { verificarToken } from '../middlewares/authMiddleware.js'

const router = Router()
const controller = new LeitorController()

router.use(verificarToken)
router.get('/leitores', (req, res) => controller.listar(req, res))
router.get('/leitores/:id', (req, res) => controller.buscarPorId(req, res))
router.post('/leitores', (req, res) => controller.cadastrar(req, res))
router.put('/leitores/:id', (req, res) => controller.atualizar(req, res))
router.delete('/leitores/:id', (req, res) => controller.deletar(req, res))

export default router
