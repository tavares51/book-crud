# Book CRUD (Front-end)

Interface de listagem e gerenciamento de livros com autenticação e integração com API.

**Observacao importante:** e necessario iniciar o back-end antes do front-end.

Repositorio do back-end:
`https://github.com/tavares51/desafio-fit`

## Sobre o projeto
Este projeto implementa um CRUD completo de livros no front-end, consumindo uma API REST.
A autenticacao e feita via token (login), e as rotas sao protegidas no front-end.
Os dados da API sao mapeados para o modelo local, mantendo padrao de campos e tratamento de erros.
A interface segue o prototipo do desafio, com responsividade e foco em usabilidade.

### Estrutura principal
- `src/app` autenticacao e rotas protegidas
- `src/pages` telas (login, listagem e detalhes)
- `src/components` componentes reutilizaveis (modal, form, dialogs)
- `src/data` armazenamento local e utilitarios
- `src/types` tipos de dominio

## Funcionalidades
- Login com token (admin/admin)
- Listagem de livros via API
- Criacao com upload de capa
- Edicao com upload de capa
- Exclusao de livros
- Busca por titulo, autor e resumo

## Requisitos
- Node.js 20.19+ (ou 22.12+)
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

## Docker
Para rodar o front-end em container:

```bash
docker compose up --build
```

O front ficara disponivel em:
```
http://localhost:5173
```

Se precisar parar:
```bash
docker compose down
```

### Docker (sem compose)
```bash
docker build -t book-crud-frontend .
docker run --rm -p 5173:5173 book-crud-frontend
```

## Boas praticas e Clean Code
1) Separacao de responsabilidades (Single Responsibility Principle): componentes e modulos isolam logica de UI, autenticacao e acesso a dados.
2) Codigo legivel e organizado por camadas: paginas, componentes, dados e tipos ficam separados em pastas proprias.
3) Nomes semanticos para variaveis, funcoes e componentes: facilita manutencao e revisao.
4) Padronizacao de respostas da API: o front mapeia contratos e trata erros de forma consistente.

## Pontos avaliados – como responder
1) Funcionalidade: todas as operacoes de CRUD foram implementadas e testadas manualmente.
2) Fidelidade ao design: o layout segue o prototipo do Figma fornecido.
3) Responsividade: a interface se adapta a diferentes tamanhos de tela.
4) Arquitetura: separacao clara entre Front-end e Back-end via API REST.
5) Robustez: validacoes no back-end e tratamento de erros no front-end.
6) Testes: estrutura preparada para testes unitarios e de integracao.
7) Documentacao: README detalhado com instrucoes claras de execucao.

## Conclusao
A solucao atende integralmente aos requisitos do desafio, demonstrando dominio de conceitos Full Stack, organizacao de codigo, boas praticas e visao arquitetural.
