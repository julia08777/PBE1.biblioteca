// Leio os campos do formulário e mando os dados para o App salvar.
export default function Leitor({ leitor, aoSalvar }) {
  function enviarFormulario(evento) {
    evento.preventDefault()
    const formulario = new FormData(evento.currentTarget) //aqui eu criei uma constante formulario que pega os dados digitados para mandar para aoSalvar, que vai salvar no App
    aoSalvar({
      nome: formulario.get('nome').trim(),  //método trim() remove espaços em branco no início e no final da string
      cpf: formulario.get('cpf').trim(),
      telefone: formulario.get('telefone').trim(),
      email: formulario.get('email').trim(),
    })
  }

  return ( //parte visual do formulário
    <form className="form" onSubmit={enviarFormulario}>
      <label>Nome completo<input name="nome" defaultValue={leitor?.nome} minLength="2" required /></label>
      <label>CPF<input name="cpf" defaultValue={leitor?.cpf} placeholder="Somente 11 números" inputMode="numeric" minLength="11" maxLength="14" required /></label>
      <label>Telefone<input name="telefone" defaultValue={leitor?.telefone} required /></label>
      <label>E-mail<input name="email" type="email" defaultValue={leitor?.email} required /></label>
      <button className="primary">Salvar leitor</button>
    </form>
  )
}
