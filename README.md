# 🐾 Patas Felizes — Creche & Pet Shop

Landing page desenvolvida para a atividade avaliativa de **Desenvolvimento Web**.
Tema: creche, hospedagem, banho & tosa e pet shop.

Stack: **React 19 + TypeScript + Vite**, com **Netlify Functions** (`nodemailer`)
para o disparo do formulário de contato por e-mail.

## Componentes implementados

- Header com navegação responsiva (menu hambúrguer no mobile)
- Hero
- Seção de serviços (cards)
- Carrossel de avaliações (depoimentos)
- **Planos / Preços**
- **Contato** (com disparo de e-mail funcional via Netlify Functions)
- **Footer**

## Como rodar localmente

```bash
npm install
```

### Opção A — só o front-end (Vite)

```bash
npm run dev
```

Abre em `http://localhost:5173`. O layout funciona, mas o **envio de e-mail não**,
porque a função depende do runtime do Netlify.

### Opção B — front + função de e-mail (recomendado)

```bash
npx netlify dev
```

Abre em `http://localhost:8888`. Aqui o redirect `/api/* → /.netlify/functions/*`
funciona e o formulário de contato envia o e-mail de verdade.

## Configuração do e-mail

Copie `.env.example` para `.env` e preencha as variáveis SMTP.
No deploy do Netlify, defina as mesmas variáveis em
**Site settings → Environment variables**.

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/`, publicada pelo Netlify.
