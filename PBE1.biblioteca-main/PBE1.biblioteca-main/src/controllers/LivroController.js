// Recebe as requisições relacionadas aos livros, organiza os dados enviados (incluindo a foto
// da capa) e coordena as ações de cadastrar, listar, buscar, atualizar e apagar no banco.
import { Livro } from "../models/Livro.js";
import { LivroRepository } from "../repository/LivroRepository.js";

const livroRepo = new LivroRepository();

export class LivroController {
  async cadastrar(req, res) {
    try {
      const { titulo, autor, isbn, anoPublicacao, quantidade } = req.body;
      const capa = req.file ? req.file.filename : null;

      const novoLivro = new Livro({
        titulo,
        autor,
        isbn,
        anoPublicacao,
        quantidade,
        capa
      });

      const salvo = await livroRepo.salvar(novoLivro);
      return res.status(201).json(salvo.toJSON());
    } catch (erro) {
      return res.status(erro.status || 400).json({ erro: erro.message });
    }
  }

  async listar(req, res) {
    try {
      const { titulo, autor, ano } = req.query;
      const livros = await livroRepo.listar({ titulo, autor, ano });
      return res.json(livros.map((livro) => livro.toJSON()));
    } catch (erro) {
      console.error(erro);
      return res.status(500).json({ erro: erro.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const livro = await livroRepo.buscarPorId(req.params.id);
      if (!livro) {
        return res.status(404).json({ erro: "Livro não encontrado." });
      }
      return res.json(livro.toJSON());
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao buscar livro." });
    }
  }

  async atualizar(req, res) {
    try {
      const { titulo, autor, isbn, anoPublicacao, quantidade } = req.body;
      const capa = req.file ? req.file.filename : null;

      const livroAtualizado = new Livro({
        titulo,
        autor,
        isbn,
        anoPublicacao,
        quantidade,
        capa
      });

      const ok = await livroRepo.atualizar(req.params.id, livroAtualizado);
      if (!ok) {
        return res.status(404).json({ erro: "Livro não encontrado." });
      }
      return res.json({ mensagem: "Livro atualizado com sucesso." });
    } catch (erro) {
      return res.status(erro.status || 400).json({ erro: erro.message });
    }
  }

  async deletar(req, res) {
    try {
      const ok = await livroRepo.deletar(req.params.id);
      if (!ok) {
        return res.status(404).json({ erro: "Livro não encontrado." });
      }
      return res.json({ mensagem: "Livro removido com sucesso." });
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao deletar livro." });
    }
  }
}