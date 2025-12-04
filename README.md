## Informações

Aluno: Renan Costa Ribeiro
Matrícula: 01812277

# 🎮 Catálogo de Jogos – React + TypeScript + JSON Server

Projeto desenvolvido para a Avaliação 2 da disciplina Frameworks Front-End (Uninassau).
A aplicação consiste em um catálogo de jogos com operações CRUD completas, utilizando React, TypeScript e JSON Server como API local.

O sistema permite:

• Listar jogos cadastrados

• Adicionar novos jogos

• Editar jogos existentes

• Remover jogos

• Persistir dados no arquivo db.json

• Exibir os dados em componentes reutilizáveis

## 📌 Objetivo do Projeto

Construir uma aplicação front-end completa, utilizando boas práticas, componentização e integração com API fake via JSON Server, atendendo aos seguintes requisitos:

React + TypeScript (Vite)

CRUD completo (Create, Read, Update, Delete)

Persistência dos dados em db.json

Estilização com CSS

Organização em componentes e páginas

Repositório público no GitHub

Vídeo de apresentação do sistema (1 a 4 minutos)

## 🚀 Tecnologias Utilizadas

• React 18

• TypeScript

• Vite

• JSON Server

• Fetch API

• CSS Modularizado

• Git & GitHub

## 📁 Estrutura de Pastas

src/
 ┣ components/
 ┃ ┣ Card.tsx
 ┃ ┣ Form.tsx
 ┃ ┗ Header.tsx
 ┣ pages/
 ┃ ┣ Home.tsx
 ┃ ┗ List.tsx
 ┣ services/
 ┃ ┗ api.ts
 ┣ App.tsx
 ┗ main.tsx

db.json


Essa estrutura segue a recomendação fornecida pelo professor no documento da AV2.

## 🔧 Instalação e Execução

Siga os passos abaixo para rodar o projeto localmente.

1️⃣ Clonar o repositório
git clone https://github.com/Renan5066/Trabalho02-CatalogoJogos
cd Trabalho02-CatalogoJogos

2️⃣ Instalar dependências
npm install

3️⃣ Iniciar o JSON Server

O arquivo db.json funciona como banco local.

npx json-server --watch db.json --port 3001


A API ficará acessível em:

http://localhost:3001/jogos

4️⃣ Rodar o projeto React
npm run dev


Aplicação disponível em:

http://localhost:5173

## 📘 Funcionalidades

✔ Listagem de Jogos

Exibe todos os jogos cadastrados.

Utiliza requisição GET para a API.

✔ Cadastro de Novo Jogo

Formulário simples e direto.

Envio usando POST.

✔ Edição de Jogos

Preenchimento automático do formulário.

Atualização pela API com PUT.

✔ Exclusão de Jogos

Remoção imediata da lista.

Requisição DELETE no JSON Server.

✔ Componentes Reutilizáveis

Card para exibição dos jogos.

Form para cadastro/edição.

Header com navegação.

## 🧩 Arquitetura da Aplicação

A aplicação segue os princípios de:

Componentização

Separação de responsabilidades

Reutilização de código

Páginas independentes

Serviço único para acessar API (api.ts)

Fluxo básico do CRUD:

Home.tsx → Página inicial

List.tsx → Listagem dos jogos

Card.tsx → Exibe cada jogo

Form.tsx → Usado tanto para criar quanto editar

api.ts → Faz as requisições HTTP

## 🖌 Estilização

Estilização simples em CSS.

Layout responsivo.

Componentes visualmente organizados.

## 🎥 Vídeo de Demonstração

https://drive.google.com/file/d/1iHO21s1xXH_iGe8jpOKuBhaVhiUJmSzL/view

## 📚 Como Contribuir

• Criar uma branch
git checkout -b minha-melhoria

• Commitar mudanças
git commit -m "melhorei o layout"

• Enviar
git push origin minha-melhoria

## 📄 Licença

Este projeto é apenas para fins acadêmicos e educativos.
