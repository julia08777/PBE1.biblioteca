// Leio os campos do formulário e mando os dados para o App salvar.
export default function Livro({ livro, aoSalvar }) {
  function enviarFormulario(evento) {
    evento.preventDefault()
    const formulario = new FormData(evento.currentTarget) //FormData objeto que lê os campos do formulário e cria um objeto com os dados
    const dados = new FormData()

    for (const campo of ['titulo', 'autor', 'isbn', 'anoPublicacao', 'quantidade']) {
      dados.append(campo, formulario.get(campo))
    }
    if (formulario.get('capa')?.size) dados.append('capa', formulario.get('capa'))
    aoSalvar(dados)
  }

  return (
    <form className="form" onSubmit={enviarFormulario}>
      <label>Título<input name="titulo" defaultValue={livro?.titulo} required /></label>
      <label>Autor<input name="autor" defaultValue={livro?.autor} required /></label>
      <label>ISBN<input name="isbn" defaultValue={livro?.isbn} required /></label>
      <label>Ano de publicação
        <input name="anoPublicacao" type="number" min="1000" max={new Date().getFullYear()} defaultValue={livro?.anoPublicacao} required />
      </label>
      <label>Quantidade
        <input name="quantidade" type="number" min="0" defaultValue={livro?.quantidade ?? 1} required />
      </label>
      <label>Capa do livro<input name="capa" type="file" accept="image/jpeg,image/png" /></label>
      <button className="primary">Salvar livro</button>
    </form>
  )
}
