// Define a estrutura de um usuário, valida se nome, e-mail e senha cumprem as regras
// mínimas de cadastro e esconde a senha na hora de devolver os dados como resposta.
export class Usuario {
  #id;
  #nome;
  #email;
  #senha;
  #cargo;

  constructor({ id = null, nome, email, senha, cargo = "bibliotecario" }) {
    this.#id = id;
    this.nome = nome;
    this.email = email;
    this.senha = senha;
    this.#cargo = cargo;
  }

  get id() { return this.#id; }
  get nome() { return this.#nome; }
  get email() { return this.#email; }
  get senha() { return this.#senha; }
  get cargo() { return this.#cargo; }

  set nome(valor) {
    if (!valor || valor.trim().length < 2) {
      throw new Error("Nome deve ter pelo menos 2 caracteres.");
    }
    this.#nome = valor.trim();
  }

  set email(valor) {
    if (!valor || !valor.includes("@")) {
      throw new Error("E-mail inválido.");
    }
    this.#email = valor.trim().toLowerCase();
  }

  set senha(valor) {
    if (!valor || valor.length < 4) {
      throw new Error("Senha deve ter pelo menos 4 caracteres.");
    }
    this.#senha = valor;
  }

  toJSON() {
    return {
      id: this.#id,
      nome: this.#nome,
      email: this.#email,
      cargo: this.#cargo
    };
  }
}