# 🚀 Portfolio — Desenvolvimento Web II

Repositório desenvolvido para a disciplina **Desenvolvimento Web II**, do curso Técnico em Informática Integrado ao Ensino Médio do **Instituto Federal do Paraná (IFPR)**.

O projeto consiste no desenvolvimento de um portfólio pessoal, integrando tecnologias de desenvolvimento Front-end, Back-end e banco de dados, com o objetivo de apresentar projetos, conhecimentos técnicos e informações profissionais do estudante.

---

## 👨‍💻 Sobre o Estudante

| Informação | Dados |
|---|---|
| **Nome** | Felipe Martins Machado Borges |
| **Instituição** | IFPR — Centro de Referência Ponta Grossa |
| **Curso** | Técnico em Informática Integrado ao Ensino Médio |
| **Turma** | 3º ano |
| **Disciplina** | Desenvolvimento Web II |
| **Professora** | Berssa |
| **Ano letivo** | 2026 |

---

## 🛠️ Tecnologias Utilizadas

O projeto utiliza diferentes tecnologias para o desenvolvimento de suas aplicações e serviços.

### 🎨 Front-end
- Angular
- React
- Vite
- HTML5
- CSS3
- JavaScript
- TypeScript

### ⚙️ Back-end
- Node.js
- Express
- PHP

### 🗄️ Banco de Dados
- MariaDB
- SQL
- PDO

### 🔧 Ferramentas
- Visual Studio Code
- Git e GitHub
- GitHub Codespaces
- npm

---

## 📂 Estrutura do Repositório

```text
portfolio-angular/
│
├── api/                     # Endpoints legados em PHP
│   ├── projetos.php
│   └── tecnologias.php
│
├── api-node/                # API Back-end em Node.js
│   ├── server.js
│   └── db.js
│
├── docs/                    # Arquivos do site publicado
│
├── portfolio-angular/       # Aplicação Front-end em Angular
│
├── portfolio-react/         # Aplicação Front-end em React + Vite
│
├── sql/                     # Scripts do banco de dados
│   ├── setup.sql
│   └── usuarios.sql
│
├── conexao.php              # Conexão PDO com o banco de dados
├── .gitignore               # Arquivos ignorados pelo Git
├── package.json             # Configurações e dependências
├── package-lock.json        # Controle das versões das dependências
└── README.md                # Documentação do projeto
```

---

## 🌐 Versão 1 — Portfólio em Angular

A primeira versão do projeto foi desenvolvida utilizando Angular, com páginas organizadas para apresentar informações pessoais, projetos e conhecimentos tecnológicos.

### 📄 Páginas disponíveis

| Página | Rota |
|---|---|
| 🏠 Início | `/` |
| 📁 Projetos | `/projetos` |
| 💻 Catálogo de Tecnologias | `/catalogo` |
| 👤 Sobre Mim | `/sobre` |
| ✉️ Contato | `/contato` |

**Endereço local:** `http://localhost:4200`

---

## ⚛️ Versão 2 — Portfólio em React + Vite

Na Aula 25, o portfólio foi recriado utilizando React com Vite, explorando uma nova abordagem para o desenvolvimento de interfaces modernas e componentes reutilizáveis.

### ▶️ Como executar

**1. Acesse a pasta do projeto:**

```bash
cd portfolio-react
```

**2. Instale as dependências:**

```bash
npm install
```

**3. Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

**4. Acesse no navegador:**

```text
http://localhost:5173
```

---

## 🗄️ Banco de Dados — MariaDB

O projeto utiliza MariaDB para armazenamento e gerenciamento das informações.

### Inicialização do banco de dados

No terminal do GitHub Codespaces, execute:

**1. Inicie o serviço MariaDB:**

```bash
sudo service mariadb start
```

**2. Execute o script de configuração inicial:**

```bash
sudo mariadb < sql/setup.sql
```

**3. Execute o script de criação das tabelas de usuários:**

```bash
sudo mariadb dwii_db < sql/usuarios.sql
```

---

## 🔌 Back-end e APIs

O repositório possui duas implementações de acesso ao Back-end:

### Node.js + Express

Localizada na pasta `api-node/`, contém a implementação da API utilizando:

- `server.js` — servidor da aplicação.
- `db.js` — configuração de conexão com o MariaDB.

### PHP

Localizada na pasta `api/`, contém endpoints legados:

- `projetos.php` — endpoint relacionado aos projetos.
- `tecnologias.php` — endpoint relacionado às tecnologias.

O arquivo `conexao.php` contém a configuração de conexão PDO utilizada pela implementação em PHP.

---

## 🎯 Objetivos do Projeto

- Desenvolver um portfólio pessoal utilizando tecnologias modernas.
- Aplicar conceitos de desenvolvimento Front-end.
- Trabalhar com componentes e organização de aplicações.
- Desenvolver e consumir APIs Back-end.
- Integrar aplicações com bancos de dados relacionais.
- Praticar a utilização de Git e GitHub para versionamento de código.
- Conhecer diferentes tecnologias e ferramentas de desenvolvimento web.
- Publicar o portfólio na internet utilizando o GitHub Pages.

---

## 🚀 Aula 29 — Portfólio publicado

Nesta etapa do projeto, o portfólio foi preparado para publicação utilizando o **GitHub Pages**, permitindo que o site possa ser acessado pela internet por meio de um endereço público.

### 🌎 Acesse o portfólio

**Link do site:**

https://SEU-USUARIO.github.io/2026-DWII-portfolio-angular/

> Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub.

### 📦 Como funciona a publicação

Os arquivos do Front-end publicados ficam armazenados na pasta `docs/`, localizada na raiz deste repositório.

O GitHub Pages utiliza essa pasta para disponibilizar o site na internet.

O site publicado pode ser acessado mesmo quando o GitHub Codespaces está desligado. Entretanto, funcionalidades que dependem da API e do banco de dados executados no Codespace podem não funcionar enquanto o ambiente estiver desligado.

### 🔄 Como publicar novamente após alterações

Sempre que houver modificações no Front-end, é necessário gerar uma nova versão da publicação e atualizar os arquivos do repositório.

No terminal, execute os comandos:

**1. Acesse a pasta do React:**

```bash
cd portfolio-react
```

**2. Gere a nova versão para publicação:**

```bash
npm run publicar
```

**3. Volte para a raiz do repositório:**

```bash
cd ..
```

**4. Adicione os arquivos atualizados:**

```bash
git add docs portfolio-react
```

**5. Registre as alterações:**

```bash
git commit -m "Publica o Portfolio"
```

**6. Envie as alterações para o GitHub:**

```bash
git push
```

### ⚠️ Observações importantes

- Antes de apresentar o site com todas as funcionalidades, abra o GitHub Codespaces.
- Inicie o serviço MariaDB e a API Back-end.
- Caso a API esteja sendo executada no Codespace, verifique se a porta correspondente está com a visibilidade adequada para acesso.
- Com o Codespace desligado, o site estático continua disponível pelo GitHub Pages, mas não consegue acessar serviços que dependem do ambiente desligado.

---

## 📚 Considerações Finais

O desenvolvimento deste projeto proporcionou a oportunidade de colocar em prática os conhecimentos adquiridos durante a disciplina de Desenvolvimento Web II.

Ao longo das aulas, foram exploradas diferentes tecnologias, linguagens e ferramentas, passando pelo desenvolvimento de interfaces com Angular e React, implementação de APIs, integração com banco de dados e publicação de aplicações na internet.

O projeto representa a evolução do aprendizado em desenvolvimento web, reunindo os conhecimentos técnicos adquiridos durante o ano letivo de 2026.

---

**Desenvolvido por Felipe Martins Machado Borges**

**IFPR — Centro de Referência Ponta Grossa**

**Desenvolvimento Web II — 2026**