import { useState } from 'react'
import { urlDaCapa } from '../api/bibliotecaApi.js'

// Mostro os livros e deixo pesquisar por título, autor ou ano.
export default function LivrosPg({ livros, carregando, erro, sessao, aoPesquisar, aoAdicionar, aoEditar, aoExcluir }) {
  const [filtros, setFiltros] = useState({ titulo: '', autor: '', ano: '' })

  function atualizarFiltro(evento) {
    setFiltros({ ...filtros, [evento.target.name]: evento.target.value })
  }

  return (
    <section>
      <div className="heading">
        <div><h1>Acervo de livros</h1><p>Pesquise por título, autor ou ano.</p></div>
        <button className="primary" onClick={aoAdicionar}>Novo livro</button>
      </div>
      {!sessao && <p className="notice">Entre com a conta da equipe para cadastrar, editar ou excluir livros.</p>}
      <form className="filters" onSubmit={(evento) => {
        evento.preventDefault()
        aoPesquisar(filtros)
      }}>
        <input name="titulo" placeholder="Título" value={filtros.titulo} onChange={atualizarFiltro} />
        <input name="autor" placeholder="Autor" value={filtros.autor} onChange={atualizarFiltro} />
        <input name="ano" type="number" placeholder="Ano" value={filtros.ano} onChange={atualizarFiltro} />
        <button>Buscar</button>
      </form>
      {carregando && <p>Carregando livros...</p>}
      {erro && <p className="error">{erro}</p>}
      {!carregando && !erro && !livros.length && <p>Nenhum livro encontrado.</p>}
      <div className="cards">
        {livros.map((livro) => (
          <article className="book" key={livro.id}>
            {livro.capa && <img src={urlDaCapa(livro.capa)} alt={`Capa de ${livro.titulo}`} />}
            <div className="book-info">
              <h3>{livro.titulo}</h3>
              <p>{livro.autor}</p>
              <small>{livro.anoPublicacao} · ISBN {livro.isbn}</small>
              <p>{livro.quantidade} exemplar(es)</p>
              {sessao && <div className="actions">
                <button onClick={() => aoEditar(livro)}>Editar</button>
                <button onClick={() => aoExcluir(livro)}>Excluir</button>
              </div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
