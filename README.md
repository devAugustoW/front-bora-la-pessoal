# Bora Lá, Pessoal – Front-End
Aplicação web para visualização das análises emocionais de aulas, obtidas por modelos de Machine Learning (emoções do professor, alunos, ruído e satisfação geral).


## 🎯 Objetivo
Criar a interface web que exibe dashboards, relatórios e detalhes das turmas.  
Esta versão inicia com **layout, rotas e componentes base**, sem integração com backend.


## 🧱 Stack
- **React + Vite**
- **CSS Puro** (sem frameworks CSS)
- **React Router DOM** para navegação
- **JavaScript** (sem TypeScript)


## 📁 Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   └── TurmaCard.jsx
├── layouts/           # Layouts da aplicação
│   └── MainLayout.jsx
├── pages/             # Páginas/Rotas
│   ├── Login.jsx
│   ├── DashboardGeral.jsx
│   ├── DashboardTurma.jsx
│   └── Upload.jsx
├── routes/            # Configuração de rotas
│   └── index.jsx
├── styles/            # Estilos globais
│   └── global.css
└── main.jsx           # Ponto de entrada
```

## 🚀 Como Rodar o Projeto

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```

### 3. Acessar a aplicação
Abra seu navegador em: `http://localhost:5173`


## 📌 Rotas Disponíveis

- `/login` - Página de autenticação
- `/dashboard` - Dashboard geral com cards de todas as turmas
- `/turma/:id` - Dashboard específico de uma turma (em desenvolvimento)
- `/upload` - Página para upload de vídeos (em desenvolvimento)


## 🎨 Componentes Criados

### MainLayout
Estrutura base com:
- **Sidebar fixa** à esquerda com lista de turmas
- **Header fixo** no topo com título, pesquisa e avatar
- **Área de conteúdo** principal com scroll

### TurmaCard
Card reutilizável que exibe:
- Nome da turma
- Emoção do professor (emoji + texto)
- Emoção dos alunos (emoji + texto)
- Média de barulho (emoji + texto)
- Barra de satisfação (com cores dinâmicas)


## 📊 Dados Mockados

Por enquanto, os dados das turmas são mockados (hardcoded). Futuramente serão integrados com o backend.


## 🔮 Próximos Passos

1. ✅ Criar layout base e sistema de rotas
2. ✅ Implementar páginas principais
3. ⏳ Criar gráficos no Dashboard de Turma
4. ⏳ Integrar com API do backend
5. ⏳ Implementar autenticação real
6. ⏳ Adicionar funcionalidade de upload de vídeos


## Fluxo do Sistema (Futuro)

```
[React] → (Axios fetch)
       ↓
[Node/TS API] → valida, organiza, salva em Postgres
       ↓
[Python API] → faz a análise do vídeo
       ↓
[Node] → recebe o resultado e persiste
       ↓
[React] → exibe no dashboard
```