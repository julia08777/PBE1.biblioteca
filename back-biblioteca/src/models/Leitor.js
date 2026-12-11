// Antes dos dados irem para o banco, ele limpa espaços extras, tira pontos do CPF
// e impede que alguém seja cadastrado com informações faltando ou erradas.
export class Leitor {
  constructor({ id = null, nome, cpf, telefone, email }) {
    this.id = id
    this.nome = String(nome || '').trim()
    this.cpf = String(cpf || '').replace(/\D/g, '')
    this.telefone = String(telefone || '').trim()
    this.email = String(email || '').trim().toLowerCase()

    if (this.nome.length < 2 || this.nome.length > 140) {
      throw new Error('Nome deve ter entre 2 e 140 caracteres.')
    }
    if (this.cpf.length !== 11) throw new Error('CPF deve conter 11 números.')
    const telefoneNumerico = this.telefone.replace(/\D/g, '')
    if (telefoneNumerico.length < 10 || telefoneNumerico.length > 13) {
      throw new Error('Telefone inválido.')
    }
    if (!this.email.includes('@') || this.email.length > 150) {
      throw new Error('E-mail inválido.')
    }
  }

  toJSON() {
    return {
      id: this.id,
      nome: this.nome,
      cpf: this.cpf,
      telefone: this.telefone,
      email: this.email,
    }
  }
}
