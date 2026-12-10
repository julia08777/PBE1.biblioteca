export default function Modal({ titulo, aoFechar, children: conteudo }) {
  return ( //children é uma propriedade especial do React que permite passar elementos filhos para um componente e o evento.target é o elemento que disparou o evento, 
    <div className="overlay" onMouseDown={(evento) => { // nesse caso o conteúdo do modal, e o onMouseDown é um evento que é disparado quando o botão do mouse é pressionado
      if (evento.target === evento.currentTarget) aoFechar() //e o evento.currentTarget é o elemento que está ouvindo o evento, nesse caso a div com a classe overlay, então se o usuário clicar fora do modal, ele vai fechar o modal
    }}>
      <section className="modal">
        <div className="modal-title">
          <h2>{titulo}</h2>
          <button type="button" onClick={aoFechar}>Fechar</button>
        </div>
        {conteudo}
      </section>
    </div>
  )
}
