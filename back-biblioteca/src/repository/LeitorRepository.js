// Conversa diretamente com o banco de dados para guardar, consultar, alterar e apagar os registros dos leitores.
// Também garante que não existam dois leitores cadastrados com o mesmo CPF ou e-mail.

import connection from '../database/conexao.js'
import { Leitor } from '../models/Leitor.js'

export class LeitorRepository {
  async listar({ nome } = {}) {
    let sql = 'SELECT * FROM leitores'
    const valores = []

    if (nome) {
      sql += ' WHERE nome LIKE ?'
      valores.push(`%${nome}%`)
    }

    sql += ' ORDER BY nome'
    const [rows] = await connection.execute(sql, valores)
    return rows.map((row) => new Leitor(row))
  }

  async buscarPorId(id) {
    const [rows] = await connection.execute('SELECT * FROM leitores WHERE id = ?', [id])
    return rows.length ? new Leitor(rows[0]) : null
  }

  async salvar(leitor) {
    try {
      const [result] = await connection.execute(
        'INSERT INTO leitores (nome, cpf, telefone, email) VALUES (?, ?, ?, ?)',
        [leitor.nome, leitor.cpf, leitor.telefone, leitor.email],
      )
      return new Leitor({ ...leitor.toJSON(), id: result.insertId })
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        const duplicate = new Error('CPF ou e-mail já cadastrado.')
        duplicate.status = 409
        throw duplicate
      }
      throw error
    }
  }

  async atualizar(id, leitor) {
    try {
      const [result] = await connection.execute(
        'UPDATE leitores SET nome = ?, cpf = ?, telefone = ?, email = ? WHERE id = ?',
        [leitor.nome, leitor.cpf, leitor.telefone, leitor.email, id],
      )
      if (result.affectedRows > 0) return true
      const [rows] = await connection.execute('SELECT id FROM leitores WHERE id = ?', [id])
      return rows.length > 0
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        const duplicate = new Error('CPF ou e-mail já cadastrado por outro leitor.')
        duplicate.status = 409
        throw duplicate
      }
      throw error
    }
  }

  async deletar(id) {
    const [result] = await connection.execute('DELETE FROM leitores WHERE id = ?', [id])
    return result.affectedRows > 0
  }
}