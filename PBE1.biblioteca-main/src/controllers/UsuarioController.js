// Gerencia o cadastro de contas (criptografando a senha antes de salvar), valida o login
// gerando um token (chave de acesso) para o usuário e lista os usuários cadastrados no sistema.
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Usuario } from "../models/Usuario.js";
import { UsuarioRepository } from "../repository/UsuarioRepository.js";

const usuarioRepo = new UsuarioRepository();

export class UsuarioController {
  async cadastrar(req, res) {
    try {
      const { nome, email, senha, cargo } = req.body;
      const novoUsuario = new Usuario({ nome, email, senha, cargo });

      const senhaCriptografada = await bcrypt.hash(novoUsuario.senha, 10);
      novoUsuario.senha = senhaCriptografada;

      const salvo = await usuarioRepo.salvar(novoUsuario);
      return res.status(201).json(salvo);
    } catch (erro) {
      return res.status(erro.status || 400).json({ erro: erro.message });
    }
  }

  async login(req, res) {
    try {
      const { email, senha } = req.body;
      const usuario = await usuarioRepo.buscarPorEmail(email);

      if (!usuario) {
        return res.status(401).json({ erro: "E-mail ou senha incorretos." });
      }

      const senhaValida = await bcrypt.compare(senha, usuario.senha);
      if (!senhaValida) {
        return res.status(401).json({ erro: "E-mail ou senha incorretos." });
      }

      const token = jwt.sign(
        { id: usuario.id, cargo: usuario.cargo },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({ usuario: usuario.toJSON(), token });
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao realizar login." });
    }
  }

  async listar(req, res) {
    try {
      const usuarios = await usuarioRepo.listarTodos();
      return res.json(usuarios);
    } catch (erro) {
      return res.status(500).json({ erro: "Erro ao listar usuários." });
    }
  }
}