# Book CRUD · React + TypeScript front end

> **Portfolio case** by [Victor Tavares](https://github.com/tavares51) · Available for freelance and remote contracts
> 🇧🇷 [Resumo em português](#-resumo-em-português) · Back end: [desafio-fit (FastAPI)](https://github.com/tavares51/desafio-fit)

Single-page application for managing a book catalog, built for a technical hiring challenge from a Figma prototype. It consumes the [Books API](https://github.com/tavares51/desafio-fit) with token authentication and protected routes.

## Features

- Login with JWT, token stored client-side, protected routes
- Book list with search by title, author and summary
- Create and edit books with cover upload
- Delete with confirmation dialog
- Responsive layout following the prototype
- API contracts mapped to typed domain models, with consistent error handling

## Stack

React 19 · TypeScript · Vite · React Router · Docker

```
src/
├── app/          authentication and protected routes
├── pages/        Login, Books (list and details)
├── components/   BookForm, Modal, ConfirmDialog
├── data/         API client, local storage, mappers
└── types/        domain types
```

## Run it

Start the [back end](https://github.com/tavares51/desafio-fit) first (API on `http://localhost:8000`), then:

```bash
npm install
npm run dev          # http://localhost:5173  ·  demo login admin / admin
```

Docker: `docker compose up --build`

---

## 🇧🇷 Resumo em português

Front-end em **React + TypeScript** de um CRUD de livros, feito para um desafio técnico a partir de um protótipo no Figma. Tem login com token, rotas protegidas, busca, cadastro e edição com upload de capa e confirmação de exclusão. Consome a API em FastAPI do repositório [desafio-fit](https://github.com/tavares51/desafio-fit).

---

## Work with me · Trabalhe comigo

📧 [vhstavares@gmail.com](mailto:vhstavares@gmail.com) · 💼 [LinkedIn](https://www.linkedin.com/in/victor-hugo-soares-tavares-642255160/) · 🌐 [V2 Aliança](https://v2alianca.com.br/quem-somos)
