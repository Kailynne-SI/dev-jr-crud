# Projeto CRUD Básico: Full Stack para Dev Júnior

Este projeto é uma implementação simples de um sistema **Full Stack** (Frontend, Backend e Banco de Dados) com as funcionalidades básicas de **C**reate (Adicionar) e **R**ead (Listar), conforme o conhecimento essencial esperado de um Desenvolvedor Júnior em Web Development.

O projeto foi criado com base nos conceitos apresentados no vídeo **"TUDO QUE UM DEV JR PRECISA SABER"** de Augusto Galego.

---

## Objetivo

Criar uma aplicação web funcional para demonstrar a arquitetura básica de um sistema, incluindo:
1.  Servidor Backend (API)
2.  Persistência de Dados (Banco de Dados)
3.  Interface de Usuário (Frontend)

## Funcionalidades

* **Listar Produtos:** Rota `GET /produtos` que exibe todos os itens salvos no banco de dados.
* **Adicionar Produtos:** Rota `POST /produtos` que recebe dados de um formulário e insere um novo produto no banco de dados.

## Tecnologias Utilizadas

| Camada | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Backend (Server)** | Node.js | Ambiente de execução JavaScript. |
| | Express.js | Framework minimalista para criação da API. |
| **Banco de Dados** | SQLite3 | Banco de dados leve e sem servidor para persistência local. |
| **Frontend (Cliente)** | HTML, CSS, JavaScript | Interface do usuário e lógica de comunicação com a API (utilizando `fetch`). |
| **Ferramenta** | npm | Gerenciador de pacotes para dependências. |

---

## Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto em sua máquina.

### Pré-requisitos

Você precisa ter o **Node.js** instalado em seu sistema.

### Passo 1: Clone ou Crie o Projeto

1.  Crie a pasta do projeto (ex: `dev-jr-crud`).
2.  Navegue até a pasta no seu terminal:
    ```bash
    cd dev-jr-crud
    ```

### Passo 2: Inicializar e Instalar Dependências

Execute os comandos abaixo para inicializar o projeto e baixar os módulos necessários (`express`, `sqlite3` e `cors`):

```bash
# 1. Inicializa o arquivo package.json
npm init -y

# 2. Instala as dependências do backend
npm install express sqlite3 cors