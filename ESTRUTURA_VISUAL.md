# 🎨 Estrutura Visual do Projeto

## 📊 Hierarquia de Componentes

```
App
 └── Routes (React Router)
      ├── /login → Login (sem layout)
      │
      └── / → MainLayout
           ├── Sidebar
           ├── Header
           └── <Outlet> (conteúdo dinâmico)
                ├── /dashboard → DashboardGeral
                │                 └── TurmaCard (x6)
                ├── /turma/:id → DashboardTurma
                └── /upload → Upload
```


## 🗂️ Arquivos Criados

### ⚙️ Configuração Base
```
├── package.json          # Dependências e scripts
├── vite.config.js        # Configuração do Vite
├── index.html            # HTML principal
└── .gitignore            # Arquivos a ignorar no Git
```

### 📁 Código Fonte (src/)
```
src/
├── main.jsx                    # 🚀 Ponto de entrada da aplicação
├── App.jsx                     # 🎯 Componente raiz
│
├── 📂 routes/
│   └── index.jsx               # 🗺️ Definição de rotas
│
├── 📂 layouts/
│   ├── MainLayout.jsx          # 🏗️ Layout principal (moldura)
│   └── MainLayout.css
│
├── 📂 components/
│   ├── Header.jsx              # 📌 Cabeçalho fixo
│   ├── Header.css
│   ├── Sidebar.jsx             # 📋 Menu lateral
│   ├── Sidebar.css
│   ├── TurmaCard.jsx           # 🎴 Card de turma
│   └── TurmaCard.css
│
├── 📂 pages/
│   ├── Login.jsx               # 🔐 Tela de login
│   ├── Login.css
│   ├── DashboardGeral.jsx      # 📊 Dashboard principal
│   ├── DashboardGeral.css
│   ├── DashboardTurma.jsx      # 📈 Dashboard de turma
│   ├── DashboardTurma.css
│   ├── Upload.jsx              # 📤 Upload de vídeos
│   └── Upload.css
│
└── 📂 styles/
    └── global.css              # 🎨 Estilos globais
```


## 🔄 Fluxo de Dados

### Login → Dashboard
```
Usuario preenche formulário
        ↓
   Click no botão
        ↓
handleLogin é executado
        ↓
  navigate('/dashboard')
        ↓
React Router muda a URL
        ↓
DashboardGeral é renderizado
```

### Renderização de Cards
```
DashboardGeral
    ↓
  array de turmas (dados mockados)
    ↓
  .map() percorre cada turma
    ↓
  cria um <TurmaCard turma={dados} />
    ↓
  TurmaCard recebe props e renderiza
```


## 🎨 Sistema de Cores

```css
--primary-blue: #0ea5e9    /* Azul principal */
--light-blue: #e0f2fe      /* Azul claro */
--bg-gray: #f5f7fa         /* Cinza de fundo */
--white: #ffffff           /* Branco */
--text-dark: #1e293b       /* Texto escuro */
--text-gray: #64748b       /* Texto cinza */
--border-light: #e2e8f0    /* Bordas claras */
--green: #22c55e           /* Verde (sucesso) */
--yellow: #fbbf24          /* Amarelo (aviso) */
--red: #ef4444             /* Vermelho (erro) */
```


## 📱 Layout Responsivo

### Desktop (> 768px)
```
┌─────────────────────────────────────┐
│          Header (fixo)              │
├─────┬───────────────────────────────┤
│     │                               │
│  S  │        Content                │
│  i  │        (scroll)               │
│  d  │                               │
│  e  │    ┌──────┐  ┌──────┐        │
│  b  │    │ Card │  │ Card │        │
│  a  │    └──────┘  └──────┘        │
│  r  │                               │
│     │    ┌──────┐  ┌──────┐        │
│     │    │ Card │  │ Card │        │
│     │    └──────┘  └──────┘        │
└─────┴───────────────────────────────┘
```

### Mobile (< 768px)
```
┌─────────────────┐
│     Header      │
├─────────────────┤
│   Content       │
│                 │
│  ┌───────────┐  │
│  │   Card    │  │
│  └───────────┘  │
│                 │
│  ┌───────────┐  │
│  │   Card    │  │
│  └───────────┘  │
└─────────────────┘
(Sidebar colapsada)
```


## 🎭 Estados dos Componentes

### TurmaCard
```
Props recebidas:
  - turma.nome
  - turma.emocaoProfessor { emoji, texto }
  - turma.emocaoAlunos { emoji, texto }
  - turma.barulho { emoji, texto }
  - turma.satisfacao (0-100)

Renderização:
  1. Título da turma
  2. 3 linhas com ícone + emoji + texto
  3. Barra de progresso colorida
```

### Login
```
Estados:
  - email (useState)
  - senha (useState)

Eventos:
  - onChange nos inputs → atualiza estados
  - onSubmit no form → navega para /dashboard
```


## 🚦 Rotas Configuradas

| Rota          | Componente        | Layout  | Descrição                    |
|---------------|-------------------|---------|------------------------------|
| `/login`      | Login             | Não     | Página de autenticação       |
| `/dashboard`  | DashboardGeral    | Sim     | Dashboard com todos os cards |
| `/turma/:id`  | DashboardTurma    | Sim     | Detalhes de uma turma        |
| `/upload`     | Upload            | Sim     | Upload de vídeos             |


## 📦 Componentes Reutilizáveis

### TurmaCard
**Onde usar:** Em qualquer lugar que precise exibir dados de uma turma

**Como usar:**
```jsx
<TurmaCard 
  turma={{
    nome: 'Turma A I',
    emocaoProfessor: { emoji: '😊', texto: 'Positivo' },
    emocaoAlunos: { emoji: '😄', texto: 'Positivo' },
    barulho: { emoji: '😌', texto: 'Baixo' },
    satisfacao: 75
  }}
/>
```


## 🔍 Como Encontrar Coisas

| O que você quer fazer...              | Onde procurar                |
|---------------------------------------|------------------------------|
| Adicionar uma nova página             | `src/pages/` + `src/routes/` |
| Mudar o header                        | `src/components/Header.jsx`  |
| Mudar a sidebar                       | `src/components/Sidebar.jsx` |
| Mudar cores globais                   | `src/styles/global.css`      |
| Mudar dados mockados                  | `src/pages/DashboardGeral.jsx` |
| Adicionar uma nova rota               | `src/routes/index.jsx`       |
| Mudar o layout geral                  | `src/layouts/MainLayout.jsx` |


## 🎯 Checklist de Funcionalidades

### ✅ Implementado
- [x] Projeto Vite configurado
- [x] Sistema de rotas com React Router
- [x] Layout responsivo (Header + Sidebar + Content)
- [x] Página de Login com formulário
- [x] Dashboard Geral com cards mockados
- [x] Navegação entre páginas
- [x] Componentes reutilizáveis
- [x] CSS organizado e modular
- [x] Cores e design consistentes

### ⏳ Para Implementar (Futuro)
- [ ] Integração com backend (API)
- [ ] Autenticação real (JWT)
- [ ] Gráficos no Dashboard de Turma
- [ ] Upload funcional de vídeos
- [ ] Loading states e feedback visual
- [ ] Tratamento de erros
- [ ] Testes automatizados
- [ ] Dark mode
- [ ] Internacionalização (i18n)


## 💻 Comandos Úteis

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview
```


## 🐛 Troubleshooting

### Servidor não inicia
```bash
# Verifique se as dependências estão instaladas
npm install

# Tente limpar o cache
rm -rf node_modules
npm install
```

### Página em branco
- Abra o console do navegador (F12)
- Verifique erros de importação
- Confirme que todas as rotas estão corretas

### Estilos não aplicados
- Verifique se o import do CSS está correto
- Confirme o nome das classes CSS
- Use o DevTools para inspecionar o elemento


## 📚 Recursos de Aprendizado

1. **React Docs:** https://react.dev
2. **Vite Docs:** https://vitejs.dev
3. **React Router:** https://reactrouter.com
4. **CSS Tricks:** https://css-tricks.com
5. **MDN Web Docs:** https://developer.mozilla.org

