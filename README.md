# Book CRUD (Front-end)

Interface de listagem e gerenciamento de livros com autenticação e integração com API.

**Observacao importante:** e necessario iniciar o back-end antes do front-end.

Repositorio do back-end:
`https://github.com/tavares51/desafio-fit`

## Funcionalidades
- Login com token (admin/admin)
- Listagem de livros via API
- Criacao com upload de capa
- Edicao com upload de capa
- Exclusao de livros
- Busca por titulo, autor e resumo

## Requisitos
- Node.js 18+ (ou superior)
- npm (ou yarn/pnpm)
- Back-end rodando em `http://localhost:8000`

## Passo a passo (back-end)
1) Clone o repositorio do back-end:
```bash
git clone https://github.com/tavares51/desafio-fit
```

2) Siga o README do back-end para instalar dependencias e subir o servidor.

3) Garanta que a API esteja respondendo em `http://localhost:8000`.

## Passo a passo (front-end)
1) Instale as dependencias:
```bash
npm install
```

2) Inicie o front-end:
```bash
npm run dev
```

3) Acesse no navegador:
```
http://localhost:5173
```

## Credenciais de acesso
- Usuario: `admin`
- Senha: `admin`

## Observacoes
- Se aparecer erro de CORS, configure o back-end para aceitar o origin do front-end.
- O token de acesso e salvo no `localStorage`.

## Scripts disponiveis
- `npm run dev` inicia o servidor de desenvolvimento
- `npm run build` gera build de producao
- `npm run preview` roda a build localmente
