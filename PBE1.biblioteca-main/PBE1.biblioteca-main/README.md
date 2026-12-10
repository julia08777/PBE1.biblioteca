# Back-end Saber Aberto

## Preparar o banco

Crie o banco indicado por `DB_NAME` no arquivo `.env` e execute `src/database/schema.sql` nele. O arquivo cria as tabelas de usuários, livros e leitores.

## Iniciar a API

Na pasta do back-end, execute `npm start`. A API ficará disponível em `http://localhost:3000/api`.

## Testar no Insomnia

1. Cadastre uma conta: `POST /api/usuarios`, JSON:

   ```json
   {
     "nome": "Bibliotecário",
     "email": "biblioteca@exemplo.com",
     "senha": "1234"
   }
   ```

2. Faça login: `POST /api/login`, com o mesmo e-mail e senha. Copie o `token` da resposta.
3. Para rotas protegidas, envie o cabeçalho `Authorization: Bearer <token>`.

### Livros

- `GET /api/livros` — lista; aceita `titulo`, `autor` e `ano` como filtros.
- `GET /api/livros/:id` — consulta um livro.
- `POST /api/livros` — cadastra; requer token.
- `PUT /api/livros/:id` — atualiza; requer token.
- `DELETE /api/livros/:id` — remove; requer token.

### Leitores

Todas as rotas de leitores requerem token. O corpo de criação e atualização é JSON:

```json
{
  "nome": "Leitor de teste",
  "cpf": "12345678901",
  "telefone": "11999999999",
  "email": "leitor@exemplo.com"
}
```

- `GET /api/leitores` — lista; aceita o filtro `nome`.
- `GET /api/leitores/:id` — consulta um leitor.
- `POST /api/leitores` — cadastra.
- `PUT /api/leitores/:id` — atualiza.
- `DELETE /api/leitores/:id` — remove.
