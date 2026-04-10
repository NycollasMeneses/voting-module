# Módulo de Votação Interativa

Aplicação SPA construída com **Vue 3** para simular um fluxo de votação corporativa. O projeto contempla duas telas principais: uma para votar e outra para visualizar os resultados consolidados.

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento será iniciado (por padrão em `http://localhost:5173`).

Para gerar o build de produção:

```bash
npm run build
npm run preview
```

## Stack técnica

| Tecnologia | Motivo |
|---|---|
| **Vue 3** (Composition API + `<script setup>`) | Sintaxe concisa, melhor inferência de tipos e reatividade granular |
| **Vite** | Build instantâneo com HMR, ideal para projetos modernos com Vue |
| **Pinia** | Store oficial do Vue 3 — API simples, suporte a devtools e sem boilerplate excessivo |
| **Vue Router** | Navegação entre telas de votação (`/votar`) e resultados (`/resultados`) |
| **CSS puro com variáveis** | Manter o projeto leve e sem dependência de framework CSS externo |

## Decisões técnicas

- **Composition API com `<script setup>`**: reduz código boilerplate e facilita a leitura dos componentes.
- **Pinia em vez de Vuex**: é a solução oficial recomendada para Vue 3, com API mais enxuta e DevTools integrado.
- **Dados mockados em memória**: simula um cenário real com votos pré-populados. Ideal para demonstração sem necessidade de backend.
- **Componentização**: `VoteOption`, `ResultBar` e `ConfirmModal` foram separados para reutilização e organização.
- **Redirecionamento pós-voto**: após votar, o usuário é automaticamente levado à tela de resultados. Caso tente voltar à tela de votação, é redirecionado se já tiver votado.
- **Transições entre rotas**: `<Transition>` do Vue aplicada na troca de views para uma experiência mais fluida.
- **Barras de progresso animadas**: a largura é animada via CSS transition após montagem do componente, criando um efeito visual de "preenchimento" progressivo.

## Estrutura do projeto

```
voting-module/
├── public/
├── src/
│   ├── assets/
│   │   └── main.css            # Estilos globais e variáveis CSS
│   ├── components/
│   │   ├── VoteOption.vue      # Card de opção de voto
│   │   ├── ResultBar.vue       # Barra de progresso do resultado
│   │   └── ConfirmModal.vue    # Modal de confirmação de voto
│   ├── views/
│   │   ├── VotingView.vue      # Tela de votação
│   │   └── ResultsView.vue     # Tela de resultados
│   ├── stores/
│   │   └── voting.js           # Pinia store (state, getters, actions)
│   ├── router/
│   │   └── index.js            # Rotas do Vue Router
│   ├── data/
│   │   └── mockData.js         # Dados mock do evento e opções
│   ├── App.vue                 # Layout raiz com navegação
│   └── main.js                 # Bootstrap da aplicação
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## O que faria numa v2

- **Backend real** com API REST (POST para voto, GET para resultados) usando Node.js/Express ou similar.
- **Tempo real** com WebSocket ou SSE para atualização live dos resultados.
- **Autenticação** por sessão ou token para vincular votos a usuários e evitar duplicidade.
- **Anti-fraude** com limitação por cookie/device ID e rate limiting.
- **Gráficos** com Chart.js ou D3 para visualizações mais ricas.
- **Persistência** com banco de dados (PostgreSQL/MongoDB) e opcionalmente `localStorage` como cache local.
- **Testes** unitários com Vitest e testes de componente com Vue Testing Library.
- **Acessibilidade** aprimorada: labels, gerenciamento de foco, atributos `aria-*`.
- **i18n** para suporte a múltiplos idiomas.

## Uso de IA no desenvolvimento

A IA (Cursor + Claude) foi utilizada como ferramenta de apoio durante o desenvolvimento:

- **Planejamento**: geração do plano estrutural do projeto (arquitetura, estrutura de pastas, definição de componentes).
- **Scaffold**: criação inicial dos arquivos base seguindo as decisões técnicas definidas no plano.
- **Componentes**: esboço dos componentes Vue com Composition API, incluindo lógica de store e estilização.
- **Revisão**: ajustes de CSS, refinamento de UX e validação de boas práticas.
- **README**: estruturação e redação deste documento.

Todo o código foi revisado e validado manualmente para garantir que atende aos requisitos do desafio.
