// Define a estrutura de um livro e valida se os dados (título, autor, ISBN, ano e quantidade)
// estão corretos antes de serem salvos no banco, além de preparar as informações para resposta.
export class Livro {
  #id;
  #titulo;
  #autor;
  #isbn;
  #anoPublicacao;
  #quantidade;
  #capa;

  constructor({ id = null, titulo, autor, isbn, anoPublicacao, quantidade = 1, capa = null }) {
    this.#id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.isbn = isbn;
    this.anoPublicacao = anoPublicacao;
    this.quantidade = quantidade;
    this.#capa = capa;
  }

  get id() { return this.#id; }
  get titulo() { return this.#titulo; }
  get autor() { return this.#autor; }
  get isbn() { return this.#isbn; }
  get anoPublicacao() { return this.#anoPublicacao; }
  get quantidade() { return this.#quantidade; }
  get capa() { return this.#capa; }

  set titulo(valor) {
    if (!valor || valor.trim() === "") {
      throw new Error("O título é obrigatório.");
    }
    this.#titulo = valor.trim();
  }

  set autor(valor) {
    if (!valor || valor.trim() === "") {
      throw new Error("O autor é obrigatório.");
    }
    this.#autor = valor.trim();
  }

  set isbn(valor) {
    const apenasNumeros = String(valor || "").replace(/[^0-9]/g, "");
    if (apenasNumeros.length !== 10 && apenasNumeros.length !== 13) {
      throw new Error("ISBN deve ter 10 ou 13 números.");
    }
    this.#isbn = apenasNumeros;
  }

  set anoPublicacao(valor) {
    const ano = Number(valor);
    if (!ano || ano < 1000 || ano > new Date().getFullYear()) {
      throw new Error("Ano de publicação inválido.");
    }
    this.#anoPublicacao = ano;
  }

  set quantidade(valor) {
    const qtd = Number(valor);
    if (isNaN(qtd) || qtd < 0) {
      throw new Error("Quantidade inválida.");
    }
    this.#quantidade = qtd;
  }

  setCapa(nomeArquivo) {
    this.#capa = nomeArquivo;
  }

  toJSON() {
    return {
      id: this.#id,
      titulo: this.#titulo,
      autor: this.#autor,
      isbn: this.#isbn,
      anoPublicacao: this.#anoPublicacao,
      quantidade: this.#quantidade,
      capa: this.#capa
    };
  }
}