// Página onde eu apresento um resumo simples e um atalho para o acervo.
export default function Inicio({ quantidadeDeLivros, quantidadeDeLeitores, aoAbrirLivros }) {
  return (
    <section>
      <h1>Bem-vindo à Saber Aberto</h1>
      <p>Organize o acervo e os cadastros da biblioteca comunitária.</p>
      <div className="summary">
        <article><strong>{quantidadeDeLivros}</strong><span>livros cadastrados</span></article>
        <article><strong>{quantidadeDeLeitores}</strong><span>leitores cadastrados</span></article>
      </div>
      <button className="primary" onClick={aoAbrirLivros}>Consultar acervo</button>
    </section>
  )
}
//componetes visuais