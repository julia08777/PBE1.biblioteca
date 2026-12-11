// Conecta diretamente com o banco de dados MySQL para salvar, buscar (com filtros),
// editar e apagar os livros na tabela, além de evitar o cadastro de ISBNs duplicados.
import connection from "../database/conexao.js";
import { Livro } from "../models/Livro.js";

export class LivroRepository {
  async salvar(livro) {
    const sql = `
      INSERT INTO livros (titulo, autor, isbn, ano_publicacao, quantidade, capa)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    try {
      const [resultado] = await connection.execute(sql, [
        livro.titulo,
        livro.autor,
        livro.isbn,
        livro.anoPublicacao,
        livro.quantidade,
        livro.capa
      ]);
      return new Livro({ ...livro.toJSON(), id: resultado.insertId });
    } catch (erro) {
      if (erro.code === "ER_DUP_ENTRY") {
        const err = new Error("Já existe um livro cadastrado com esse ISBN.");
        err.status = 409;
        throw err;
      }
      throw erro;
    }
  }

  async listar({ titulo, autor, ano } = {}) {
    let sql = "SELECT * FROM livros WHERE 1=1";
    const valores = [];

    if (titulo) {
      sql += " AND titulo LIKE ?";
      valores.push(`%${titulo}%`);
    }
    if (autor) {
      sql += " AND autor LIKE ?";
      valores.push(`%${autor}%`);
    }
    if (ano) {
      sql += " AND ano_publicacao = ?";
      valores.push(Number(ano));
    }

    const [rows] = await connection.execute(sql, valores);
    return rows.map(
      (item) =>
        new Livro({
          id: item.id,
          titulo: item.titulo,
          autor: item.autor,
          isbn: item.isbn,
          anoPublicacao: item.ano_publicacao,
          quantidade: item.quantidade,
          capa: item.capa
        })
    );
  }

  async buscarPorId(id) {
    const [rows] = await connection.execute("SELECT * FROM livros WHERE id = ?", [id]);
    if (rows.length === 0) return null;

    const item = rows[0];
    return new Livro({
      id: item.id,
      titulo: item.titulo,
      autor: item.autor,
      isbn: item.isbn,
      anoPublicacao: item.ano_publicacao,
      quantidade: item.quantidade,
      capa: item.capa
    });
  }

  async atualizar(id, livro) {
    const sql = `
      UPDATE livros
      SET titulo = ?, autor = ?, isbn = ?, ano_publicacao = ?, quantidade = ?, capa = COALESCE(?, capa)
      WHERE id = ?
    `;
    try {
      const [resultado] = await connection.execute(sql, [
        livro.titulo,
        livro.autor,
        livro.isbn,
        livro.anoPublicacao,
        livro.quantidade,
        livro.capa,
        id
      ]);
      if (resultado.affectedRows > 0) return true;
      const [rows] = await connection.execute("SELECT id FROM livros WHERE id = ?", [id]);
      return rows.length > 0;
    } catch (erro) {
      if (erro.code === "ER_DUP_ENTRY") {
        const err = new Error("Já existe outro livro com esse ISBN.");
        err.status = 409;
        throw err;
      }
      throw erro;
    }
  }

  async deletar(id) {
    const [resultado] = await connection.execute("DELETE FROM livros WHERE id = ?", [id]);
    return resultado.affectedRows > 0;
  }
}