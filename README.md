<p align="center">
  <a href="https://plango-app.up.railway.app/" target="blank">
  <img src=".\src\assets\logo.png" width="200" alt="Plango Logo" /></a>
</p> 

<h1 align="center"><strong>Frontend</strong></h1>

> **Plataforma de Planejamento Financeiro para Wishlists e Compras Inteligentes**

O **Plango** é uma aplicação web desenvolvida para auxiliar usuários a planejarem a realização de seus desejos de compra (*Wishlist*) com responsabilidade financeira. A partir da análise de renda, gastos fixos e faturas futuras, a plataforma projeta o fluxo de caixa mensal e sugere o melhor momento e método de pagamento (à vista com desconto ou parcelado sem juros).

---

## 🚀 Funcionalidades Principais

- **Autenticação de Usuários:** Cadastro, login e gestão de sessão integrada ao Supabase.
- **Formulário de Cenário Financeiro:**
  - Entrada de renda mensal e custos fixos.
  - Projeção de faturas recorrentes de cartão de crédito.
  - Cadastro interativo de itens da *Wishlist* (descrição, valor, parcelamento ou desconto à vista).
- **Dashboard Interativo & Diagnóstico:**
  - Exibição da sobra mensal inicial, valor total da Lista de Desejos e tempo estimado para conclusão da lista.
  - Exibição da distribuição de saldo e itens da Lista.
  - Gráficos visuais (Recharts) demonstrando o fluxo de caixa acumulado mês a mês.
- **Cronograma de Compras (Timeline):**
  - Recomendações detalhadas com justificativas financeiras (ex: *"Comprar no Mês 1 à vista com 10% de desconto"* ou *"Parcelar em 3x de R$ 100,00"*).
  - Detalhamento de cada mês do cronograma sugerido.
  - Alerta para itens não planejáveis dentro do orçamento limite.

---

A camada de apresentação foi construída utilizando **NextJs** e **TypeScript**, garantindo performance, acessibilidade e experiência do usuário (UX). A aplicação oferece:

- Interface moderna e responsiva
- Gerenciamento de planejamentos financeiros
- Dashboards com gráficos interativos utilizando Recharts
- Autenticação e gerenciamento de sessão com Supabase
- Gerenciamento global de estado utilizando Zustand
- Componentes acessíveis e reutilizáveis
- Navegação otimizada com App Router do Next.js

---

## 🏗️ Arquitetura 

O projeto segue a arquitetura recomendada pelo Next.js App Router, com separação clara das responsabilidades da aplicação:

- Pages responsáveis pela composição das telas e navegação;
- Components reutilizáveis para construção da interface;
- Hooks para encapsular lógicas reutilizáveis;
- Stores utilizando Zustand para gerenciamento global de estado;
- Services responsáveis pela comunicação com o backend e serviços externos;
- Utils contendo funções auxiliares e formatações;
- Tipos e interfaces centralizados para garantir tipagem consistente em toda a aplicação.

Essa organização facilita:

- manutenção do código;
- escalabilidade da aplicação;
- reutilização de componentes e lógica;
- legibilidade e organização do projeto;
- evolução contínua da interface.

---
## 🛠️ Tecnologias

### Framework

* NextJS v16
* React v19
* TypeScript v5

### Consumo de API

* `fetch` com suporte a Bearer JWT Tokens
* Rotas intermediadas por **Next.js Rewrites / Route Handlers (Reverse Proxy)** para ofuscação da API NestJS e suporte a Bearer JWT Tokens.

### Autenticação

* Supabase

### Gerenciamento de Estado Global

* Zustand
* persist

### Estilização e Componentes

* Tailwind CSS
* Tailwind merge
* React Toastify
* Recharts
* HeadlessUI
* Lucid React
* React Icons 

### Qualidade de Código

* ESLint
* Prettier

---

## 📁 Estrutura do projeto

```text
plango-frontend/            
├── src/
│   ├── api/                # Centralizador da chamada à API
│   ├── app/                
│   │   ├── (auth)/         # Páginas de login e cadastro
│   │   ├── (site)/         # Páginas autenticadas
│   │   ├── components/     # Componentes (UI)
│   │   ├── layout.tsx      # Root Layout
│   │   └── globals.css     # CSS
│   ├── assets/             # Ativos (imagens, favicon, ícones)
│   ├── hooks/              # Hook de sessão do usuário
│   ├── integrations/       # Supabase
│   ├── stores/             # Stores criadas com Zustand
│   ├── utils/              # Funções utilitárias e formatadores (Moeda, Porcentagem)
│   └── middleware/         # Middleware
├── next.config.ts          # Configurações do Next
└── tsconfig.json           # Configurações do TypeScript
```

> A estrutura pode evoluir conforme novos módulos forem adicionados.

---

# ⚙️ Pré-requisitos

Antes de iniciar o projeto, certifique-se de possuir instalado:

* Node.js 22+
* npm (ou yarn)
* Git

---

# 🚀 Instalação

Clone o projeto

```bash
git clone <url-do-repositorio>
```

Entre na pasta

```bash
cd plango
```

Instale as dependências

```bash
npm install
```

Configure as Variáveis de Ambiente. Crie um arquivo .env na raiz do projeto seguindo o exemplo:

```env

API_BASE_URL="http://localhost:8080"

NEXT_PUBLIC_SUPABASE_URL=xxxxxxxxxxxxxxxx
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=xxxxxxxxxxxxxxxx
```

> Ajuste as variáveis conforme o ambiente de desenvolvimento.
> 
---

# ▶️ Executando o projeto

Modo desenvolvimento

```bash
npm run dev
```
Build da aplicação

```bash
npm run build
```

Executar versão compilada

```bash
npm run start
```

Acesse no navegador:
Abra http://localhost:3000 para visualizar a aplicação.

# 📦 Scripts disponíveis

| Script                | Descrição                                   |
| --------------------- | ------------------------------------------- |
| `npm run dev`         | Executa a aplicação em modo desenvolvimento |
| `npm run start:debug` | Executa em modo debug                       |
| `npm run build`       | Compila o projeto                           |
| `npm run start`       | Executa a versão compilada                  |
| `npm run start:prod`  | Executa a aplicação em produção             |
| `npm run lint`        | Executa o ESLint                            |
| `npm run format`      | Formata o código utilizando Prettier        |


🌐 Deploy e Infraestrutura
O deploy da aplicação web é realizado de forma automatizada via pipeline de CI/CD integrado à plataforma Railway, conectado diretamente à branch main do repositório.

# 📄 Licença

Projeto de uso privado.

Todos os direitos reservados.
Este projeto foi desenvolvido por Élen Brodt como Trabalho de Conclusão de Curso (TCC) para a Pós-Graduação em Desenvolvimento Web Full Stack.
