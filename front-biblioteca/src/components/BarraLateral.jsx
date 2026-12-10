// Mostro o menu e os botões para entrar ou sair da conta.
export default function BarraLateral({ paginaAtual, aoNavegar, sessao, aoEntrar, aoSair }) {
  return (
    <aside className="sidebar">
      <h2>Saber Aberto</h2>
      <p>Biblioteca comunitária</p>
      {/* O map cria um botão para cada nome de página. */}
      {['Início', 'Livros', 'Leitores'].map((pagina) => ( //.map() é um metodo que cria um novo array a partir de um array existente, nesse caso ele vai criar um botão para cada nome de página
        <button
          className={paginaAtual === pagina ? 'selected' : ''}
          key={pagina}
          onClick={() => aoNavegar(pagina)} //esses {} são usados pra colocar uma expressão dentro do JSX, nesse caso a expressão é uma função que chama a função aoNavegar com o nome da página como argumento
        >
          {pagina}
        </button>
      ))}
      <div className="account">
        {sessao
          ? <><span>{sessao.usuario.nome}</span><button onClick={aoSair}>Sair</button></>
          : <button onClick={aoEntrar}>Acesso da equipe</button>}
      </div>
    </aside>
  )
}
