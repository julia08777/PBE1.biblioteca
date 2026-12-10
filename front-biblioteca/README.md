# Front-end Saber Aberto

## Executar

1. No terminal do back-end, execute `npm start` dentro de `PBE1.biblioteca-main/PBE1.biblioteca-main`.
2. Em outro terminal, nesta pasta, execute `npm run dev`.
3. Abra o endereço exibido pelo Vite. A API padrão é `http://localhost:3000/api`.

Para usar outra URL da API, configure `VITE_API_URL` antes de iniciar o Vite.

## Organização

- `src/api`: chamadas HTTP para livros, leitores e login.
- `src/components`: menu, formulários e modal.
- `src/pages`: páginas inicial, livros e leitores.
- `src/App.jsx`: navegação e integração das páginas com a API.

O gerenciamento de leitores e as alterações no acervo exigem login.
