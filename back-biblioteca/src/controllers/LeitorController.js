// Esse arquivo gerencia as ações relacionadas aos leitores do sistema,
// permitindo listar todos os leitores, buscar um leitor específico, 
// cadastrar novos perfis, atualizar informações existentes e remover cadastros.

import { Leitor } from '../models/Leitor.js'
import { LeitorRepository } from '../repository/LeitorRepository.js'

const repository = new LeitorRepository()

export class LeitorController {
  async listar(req, res) {
    try {
      const leitores = await repository.listar({ nome: req.query.nome })
      return res.json(leitores.map((leitor) => leitor.toJSON()))
    } catch (error) {
      console.error(error)
      return res.status(500).json({ erro: 'Erro ao listar leitores.' })
    }
  }

  async buscarPorId(req, res) {
    try {
      const leitor = await repository.buscarPorId(req.params.id)
      if (!leitor) return res.status(404).json({ erro: 'Leitor não encontrado.' })
      return res.json(leitor.toJSON())
    } catch (error) {
      console.error(error)
      return res.status(500).json({ erro: 'Erro ao buscar leitor.' })
    }
  }

  async cadastrar(req, res) {
    try {
      const leitor = new Leitor(req.body)
      const salvo = await repository.salvar(leitor)
      return res.status(201).json(salvo.toJSON())
    } catch (error) {
      return res.status(error.status || 400).json({ erro: error.message })
    }
  }

  async atualizar(req, res) {
    try {
      const leitor = new Leitor(req.body)
      const atualizado = await repository.atualizar(req.params.id, leitor)
      if (!atualizado) return res.status(404).json({ erro: 'Leitor não encontrado.' })
      return res.json({ mensagem: 'Leitor atualizado com sucesso.' })
    } catch (error) {
      return res.status(error.status || 400).json({ erro: error.message })
    }
  }

  async deletar(req, res) {
    try {
      const removido = await repository.deletar(req.params.id)
      if (!removido) return res.status(404).json({ erro: 'Leitor não encontrado.' })
      return res.json({ mensagem: 'Leitor removido com sucesso.' })
    } catch (error) {
      console.error(error)
      return res.status(500).json({ erro: 'Erro ao remover leitor.' })
    }
  }
}