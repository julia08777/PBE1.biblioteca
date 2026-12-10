// Comunica-se com o banco de dados MySQL para salvar novos usuários (barrando e-mails
// repetidos), buscar uma conta pelo e-mail para o login e listar os usuários cadastrados.
import connection from "../database/conexao.js";
import { Usuario } from "../models/Usuario.js";

export class UsuarioRepository {
  async salvar(usuario) {
    const sql = "INSERT INTO usuarios (nome, email, senha, cargo) VALUES (?, ?, ?, ?)";
    try {
      const [resultado] = await connection.execute(sql, [
        usuario.nome,
        usuario.email,
        usuario.senha,
        usuario.cargo
      ]);
      return { id: resultado.insertId, nome: usuario.nome, email: usuario.email, cargo: usuario.cargo };
    } catch (erro) {
      if (erro.code === "ER_DUP_ENTRY") {
        const err = new Error("Este e-mail já está cadastrado.");
        err.status = 409;
        throw err;
      }
      throw erro;
    }
  }

  async buscarPorEmail(email) {
    const [rows] = await connection.execute("SELECT * FROM usuarios WHERE email = ?", [email]);
    if (rows.length === 0) return null;
    return new Usuario(rows[0]);
  }

  async listarTodos() {
    const [rows] = await connection.execute("SELECT id, nome, email, cargo FROM usuarios");
    return rows;
  }
}