import { useState } from 'react'
//professor esse hook do useState eu lembro que a gente aprendeu e usou no tema claro e escuro
//lembro que era pra alternar entre estados tipo ativado/desativado, claro/escuro, ativo/não ativo..
//nesse caso ele vai alternar entre a tela de login e a tela de cadastro

// Aqui mostro os leitores e deixo procurar os leitores pelo nome ou pelo e-mail.
export default function LeitoresPg({ leitores, carregando, erro, sessao, aoEntrar, aoAdicionar, aoEditar, aoExcluir }) {
  const [busca, setBusca] = useState('')
  const leitoresFiltrados = leitores.filter((leitor) =>
    `${leitor.nome} ${leitor.email}`.toLowerCase().includes(busca.toLowerCase()), //toLowerCase() é um método que transforma todas as letras em minúsculas, e includes() é um método que verifica se uma string contém outra string
  ) // aqui eu criei uma constante leitoresFiltrados que vai filtrar os leitores pelo nome ou pelo e-mail, usando o método filter do array e o método includes da string, e também usei o toLowerCase pra não diferenciar letras maiúsculas de minúsculas
//componetes visuais
  return (
    <section>
      <div className="heading">
        <div><h1>Leitores</h1><p>Cadastre e consulte os leitores.</p></div>
        {sessao
          ? <button className="primary" onClick={aoAdicionar}>Novo leitor</button>
          : <button className="primary" onClick={aoEntrar}>Entrar</button>}
      </div>
      {!sessao && <p className="notice">Entre para consultar e gerenciar os dados dos leitores.</p>}
      {sessao && <>
        <input className="reader-search" placeholder="Buscar por nome ou e-mail" value={busca} onChange={(evento) => setBusca(evento.target.value)} />
        {carregando && <p>Carregando leitores...</p>}
        {erro && <p className="error">{erro}</p>}
        {!carregando && !erro && !leitoresFiltrados.length && <p>Nenhum leitor encontrado.</p>}
        {!!leitoresFiltrados.length && <div className="table-scroll"><table>
          <thead><tr><th>Nome</th><th>CPF</th><th>Telefone</th><th>E-mail</th><th>Ações</th></tr></thead>
          <tbody>{leitoresFiltrados.map((leitor) => (
            <tr key={leitor.id}>
              <td>{leitor.nome}</td><td>{leitor.cpf}</td><td>{leitor.telefone}</td><td>{leitor.email}</td>
              <td className="actions">
                <button onClick={() => aoEditar(leitor)}>Editar</button>
                <button onClick={() => aoExcluir(leitor)}>Excluir</button>
              </td>
            </tr>
          ))}</tbody>
        </table></div>}
      </>}
    </section>
  )
}

