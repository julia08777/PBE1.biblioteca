// Este é o endereço do back-end que recebe os pedidos do front.
const ENDERECO_API = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '')

// Envio os dados e, quando existe, o token do usuário conectado.
async function fazerRequisicao(caminho, metodo = 'GET', corpo = null, token = null) {
  const cabecalhos = {}
  const opcoes = { method: metodo, headers: cabecalhos }

  if (token) cabecalhos.Authorization = `Bearer ${token}`

  if (corpo instanceof FormData) {
    opcoes.body = corpo
  } else if (corpo !== null) {
    cabecalhos['Content-Type'] = 'application/json'
    opcoes.body = JSON.stringify(corpo)
  }

  const resposta = await fetch(`${ENDERECO_API}${caminho}`, opcoes)
  const texto = await resposta.text()
  let dados = {}

  if (texto) {
    try {
      dados = JSON.parse(texto)
    } catch {
      throw new Error('A API retornou uma resposta inválida.')
    }
  }

  if (!resposta.ok) {
    const erro = new Error(dados.erro || `Erro na requisição (${resposta.status}).`)
    erro.status = resposta.status
    throw erro
  }
  return dados
}

export const api = {
  listarLivros(filtros = {}) {
    const parametros = new URLSearchParams(
      Object.entries(filtros).filter(([, valor]) => valor.trim()),
    ).toString()
    return fazerRequisicao(`/livros${parametros ? `?${parametros}` : ''}`)
  },
  salvarLivro(livro, id, token) {
    const caminho = id ? `/livros/${id}` : '/livros'
    const metodo = id ? 'PUT' : 'POST'
    return fazerRequisicao(caminho, metodo, livro, token)
  },
  excluirLivro(id, token) {
    return fazerRequisicao(`/livros/${id}`, 'DELETE', null, token)
  },
  listarLeitores(token) {
    return fazerRequisicao('/leitores', 'GET', null, token)
  },
  salvarLeitor(leitor, id, token) {
    const caminho = id ? `/leitores/${id}` : '/leitores'
    const metodo = id ? 'PUT' : 'POST'
    return fazerRequisicao(caminho, metodo, leitor, token)
  },
  excluirLeitor(id, token) {
    return fazerRequisicao(`/leitores/${id}`, 'DELETE', null, token)
  },
  entrar(credenciais) {
    return fazerRequisicao('/login', 'POST', credenciais)
  },
  cadastrarConta(usuario) {
    return fazerRequisicao('/usuarios', 'POST', usuario)
  },
}

export function urlDaCapa(nomeArquivo) {
  return `${ENDERECO_API.replace(/\/api$/, '')}/uploads/${encodeURIComponent(nomeArquivo)}`
}
