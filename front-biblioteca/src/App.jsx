import { useEffect, useState } from 'react'
import { api } from './api/bibliotecaApi.js'
import Livro from './components/Livro.jsx'
import Login from './components/Login.jsx'
import Modal from './components/Modal.jsx'
import Leitor from './components/Leitor.jsx'
import BarraLateral from './components/BarraLateral.jsx'
import LivrosPg from './pages/LivrosPg.jsx'
import Inicio from './pages/Inicio.jsx'
import LeitoresPg from './pages/LeitoresPg.jsx'
import './App.css'

const CHAVE_SESSAO = 'saber-aberto-sessao'
//aqui eu criei uma constante que vai guardar a chave do local storage
// Recupero o login salvo para a pessoa não ter que entrar toda vez.
function lerSessaoSalva() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_SESSAO))
  } catch {
    return null
  }
}

function App() {
  // hook useState guarda os valores que as páginas precisam mostrar.
  const [pagina, setPagina] = useState('Início')
  const [livros, setLivros] = useState([])
  const [leitores, setLeitores] = useState([])
  const [sessao, setSessao] = useState(lerSessaoSalva)
  const [carregandoLivros, setCarregandoLivros] = useState(true)
  const [carregandoLeitores, setCarregandoLeitores] = useState(Boolean(sessao?.token))
  const [modal, setModal] = useState(null)
  const [erroLivros, setErroLivros] = useState('')
  const [erroLeitores, setErroLeitores] = useState('')
  const [erroLogin, setErroLogin] = useState('')
  const [mensagem, setMensagem] = useState('')

  // Busco os livros quando a pessoa faz uma pesquisa.
  // professor lembro que a gente aprendeu que a função assincrona ou async é uma função que demora pra responder, então a gente usa o await pra esperar a resposta dela, e o try catch é pra caso dê algum erro na hora de buscar os livros, ele vai mostrar a mensagem de erro.
  
  async function carregarLivros(filtros = {}) {
    setCarregandoLivros(true)
    setErroLivros('')

    try {
      const resultado = await api.listarLivros(filtros)
      setLivros(resultado)
    } catch (erro) {
      setErroLivros(erro.message)
      setLivros([])
    } finally {
      setCarregandoLivros(false)
    }
  }

  // hook useEffect faz a busca inicial quando o sistema abre.
  //professor eu lembro que aprendemos usar o useffect pra fazer uma ação quando a tela abre, tipo buscar os livros e leitores no back-end, e também pra limpar a ação quando a tela fecha, tipo cancelar a busca se a pessoa mudar de página antes da busca terminar.
  //é basicamente pra fazer alguma coisa quando a tela abre ou quando fechamos
  useEffect(() => {
    let paginaAberta = true

    api.listarLivros()
      .then((resultado) => {
        if (paginaAberta) setLivros(resultado)
      })
      .catch((erro) => {
        if (paginaAberta) setErroLivros(erro.message)
      })
      .finally(() => {
        if (paginaAberta) setCarregandoLivros(false)
      })
//lembro que usamos o try e catch pra não deixar a aplicação parar/ travar caso dê algum erro, e o finally é pra ele sempre executar o que estiver dentro dele, mesmo que dê algum erro.
  //aqui o try e catch é pra não deixar dar erro na hora de buscar os livros
    return () => {
      paginaAberta = false
    }
  }, [])

  // Quando existe uma sessão, busco os leitores no back-end.
  useEffect(() => {
    if (!sessao?.token) return

    let paginaAberta = true

    api.listarLeitores(sessao.token)
      .then((resultado) => {
        if (paginaAberta) setLeitores(resultado)
      })
      .catch((erro) => {
        if (!paginaAberta) return

        setErroLeitores(erro.message)

        if (erro.status === 401) {
          localStorage.removeItem(CHAVE_SESSAO)
          setLeitores([])
          setCarregandoLeitores(false)
          setSessao(null)
        }
        //o local storage é tipo um lugarzinho no navegador que guarda informações, tipo o login da pessoa, e o setLeitores([]) é pra limpar a lista de leitores se der algum erro, e o setSessao(null) é pra deslogar a pessoa se o token dela não for mais válido.
      })
      .finally(() => {
        if (paginaAberta) setCarregandoLeitores(false)
      }) //o finaly já explique o que é mais acima no código

    // Evito usar a resposta se a tela mudar antes da consulta terminar.
    return () => {
      paginaAberta = false
    }
  }, [sessao?.token])

  // A mensagem some sozinha depois de alguns segundos.
  useEffect(() => {
    if (!mensagem) return

    const tempo = window.setTimeout(() => setMensagem(''), 3000)
    return () => window.clearTimeout(tempo)
  }, [mensagem])
// o setTimeout é tipo um cronômetro que espera alguns segundos pra fazer alguma coisa, 
// e o clearTimeout é pra cancelar o cronômetro se a pessoa mudar de página antes do tempo acabar.

  function sair() {
    localStorage.removeItem(CHAVE_SESSAO)  //eu lembro que a gente aprendeu nas aulas que o local storage é um lugar no navegador que guarda informações, tipo o login da pessoa
    //o removeItem é pra apagar a informação do local storage quando a pessoa sai da conta
    setSessao(null)
    setLeitores([])
    setCarregandoLeitores(false)
    setErroLeitores('')
    setMensagem('Você saiu da conta.')
  }

  async function entrar(dados, criarConta) {
    setErroLogin('') //aqui o async pega essa função set do hook usestate

    try {
      if (criarConta) {
        await api.cadastrarConta({ ...dados, cargo: 'bibliotecario' }) //o await é pra esperar a resposta do back-end antes de continuar 
      }

      const resultado = await api.entrar(dados)
      const novaSessao = {
        usuario: resultado.usuario,
        token: resultado.token,
      } //aqui o resultado do login é guardado na variavel novaSessao

      localStorage.setItem(CHAVE_SESSAO, JSON.stringify(novaSessao))
      setErroLeitores('')
      setCarregandoLeitores(true)
      setSessao(novaSessao)
      setModal(null)
      setMensagem('Acesso realizado.') //funcoes set que ficam nos hooks la encima
    } catch (erro) {
      setErroLogin(erro.message)
    }
  }

  async function salvarLivro(dados, id) {
    try {
      await api.salvarLivro(dados, id, sessao?.token)
      setModal(null)
      setMensagem(id ? 'Livro atualizado.' : 'Livro cadastrado.')
      carregarLivros()
    } catch (erro) {
      setMensagem(erro.message)
      if (erro.status === 401) sair()
    }
  }

  async function excluirLivro(livro) {
    if (!window.confirm(`Remover "${livro.titulo}" do acervo?`)) return

    try {
      await api.excluirLivro(livro.id, sessao?.token)
      setMensagem('Livro removido.')
      carregarLivros()
    } catch (erro) {
      setMensagem(erro.message)
      if (erro.status === 401) sair()
    }
  }

  async function salvarLeitor(dados, leitor) {
    try {
      await api.salvarLeitor(dados, leitor?.id, sessao.token)
      setLeitores(await api.listarLeitores(sessao.token))
      setModal(null)
      setMensagem(leitor ? 'Leitor atualizado.' : 'Leitor cadastrado.')
    } catch (erro) {
      setErroLeitores(erro.message)
      setMensagem(erro.message)
      if (erro.status === 401) sair()
    }
  }

  async function excluirLeitor(leitor) {
    if (!window.confirm(`Remover o cadastro de ${leitor.nome}?`)) return

    try {
      await api.excluirLeitor(leitor.id, sessao.token)
      setLeitores((listaAtual) => listaAtual.filter((item) => item.id !== leitor.id))
      setMensagem('Leitor removido.')
    } catch (erro) {
      setErroLeitores(erro.message)
      setMensagem(erro.message)
      if (erro.status === 401) sair()
    }
  }

  function abrirFormularioLivro(livro = null) {
    if (!sessao) {
      setModal({ tipo: 'login' })
      return
    }

    setModal({ tipo: 'livro', item: livro })
  }

  function abrirFormularioLeitor(leitor = null) {
    if (!sessao) {
      setModal({ tipo: 'login' })
      return
    }

    setModal({ tipo: 'leitor', item: leitor })
  }

  function tituloDoModal() {
    if (modal.tipo === 'livro') {
      return modal.item ? 'Editar livro' : 'Novo livro'
    }

    if (modal.tipo === 'leitor') {
      return modal.item ? 'Editar leitor' : 'Novo leitor'
    }

    return 'Acesso da equipe'
  }

  const tituloPagina = pagina === 'Início' ? 'Visão geral' : pagina
  //aqui estou usando o if ternário que aprendemos em lógica de programação
//aqui embaixo é os componentes visuais que são mostrados na tela, tipo a barra lateral, o cabeçalho, a página de livros, a página de leitores, o modal de login e o modal de cadastro de livros e leitores.
  return (
    <div className="app">
      <BarraLateral
        paginaAtual={pagina}
        aoNavegar={setPagina}
        sessao={sessao}
        aoEntrar={() => setModal({ tipo: 'login' })}
        aoSair={sair}
      />

      <main className="main">
        <header>Biblioteca / {tituloPagina}</header>

        {pagina === 'Início' && (
          <Inicio
            quantidadeDeLivros={livros.length}
            quantidadeDeLeitores={sessao ? leitores.length : '—'}
            aoAbrirLivros={() => setPagina('Livros')}
          />
        )}

        {pagina === 'Livros' && (
          <LivrosPg
            livros={livros}
            carregando={carregandoLivros}
            erro={erroLivros}
            sessao={sessao}
            aoPesquisar={carregarLivros}
            aoAdicionar={() => abrirFormularioLivro()}
            aoEditar={abrirFormularioLivro}
            aoExcluir={excluirLivro}
          />
        )}

        {pagina === 'Leitores' && (
          <LeitoresPg
            leitores={leitores}
            carregando={carregandoLeitores}
            erro={erroLeitores}
            sessao={sessao}
            aoEntrar={() => setModal({ tipo: 'login' })}
            aoAdicionar={() => abrirFormularioLeitor()}
            aoEditar={abrirFormularioLeitor}
            aoExcluir={excluirLeitor}
          />
        )}
      </main>

      {modal && (
        <Modal titulo={tituloDoModal()} aoFechar={() => setModal(null)}>
          {modal.tipo === 'livro' && (
            <Livro
              livro={modal.item}
              aoSalvar={(dados) => salvarLivro(dados, modal.item?.id)}
            />
          )}

          {modal.tipo === 'leitor' && (
            <Leitor
              leitor={modal.item}
              aoSalvar={(dados) => salvarLeitor(dados, modal.item)}
            />
          )}

          {modal.tipo === 'login' && (
            <Login erro={erroLogin} aoEnviar={entrar} />
          )}
        </Modal>
      )}

      {mensagem && <div className="toast" role="status">{mensagem}</div>}
    </div>
  )
}

export default App
