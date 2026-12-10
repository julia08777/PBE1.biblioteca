import { useState } from 'react'

// Este formulário serve para entrar ou criar a conta da equipe.
export default function Login({ erro, aoEnviar }) {
  const [modoCadastro, setModoCadastro] = useState(false)

  function enviarFormulario(evento) {
    evento.preventDefault() //impede o comportamento padrão do formulário
    const formulario = new FormData(evento.currentTarget) //a classe FormData lê os campos do formulário e cria um objeto com os dados
    aoEnviar({
      nome: formulario.get('nome')?.trim(), //método .trim() remove espaços em branco no início e no final da string
      email: formulario.get('email').trim(),
      senha: formulario.get('senha'), //o .get retorna o valor do campo do formulário com o nome especificado
    }, modoCadastro)
  }

  return (
    <form className="form" onSubmit={enviarFormulario}>
      {modoCadastro && <label>Nome<input name="nome" minLength="2" required /></label>}
      <label>E-mail<input name="email" type="email" required /></label>
      <label>Senha<input name="senha" type="password" minLength="4" required /></label>
      {/* minLength define o número mínimo de caracteres da senha. */}
      {erro && <p className="error">{erro}</p>}
      <div className="form-actions">
        <button type="button" onClick={() => setModoCadastro(!modoCadastro)}>
          {modoCadastro ? 'Já tenho conta' : 'Criar conta'}
        </button>
        {/* Esse if escolhe o texto de acordo com o modo do formulário. */}
        <button className="primary">{modoCadastro ? 'Cadastrar' : 'Entrar'}</button>
      </div>
    </form>
  )
}
