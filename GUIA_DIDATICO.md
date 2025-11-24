# 📚 Guia Didático - Entendendo o Projeto

## 🎓 Conceitos Fundamentais

### 1. O que é React?
React é uma biblioteca JavaScript para construir interfaces de usuário. Pense nele como um conjunto de **blocos de Lego** - você cria pequenos componentes (peças) e os combina para construir a aplicação completa.

**Exemplo prático:**
- Um botão é um componente
- Um card é um componente  
- Uma página inteira é feita de vários componentes combinados


### 2. O que é Vite?
Vite é uma ferramenta de build (construção) super rápida. Ele:
- Inicia o servidor de desenvolvimento rapidamente
- Atualiza a página automaticamente quando você salva um arquivo (Hot Reload)
- Empacota o código para produção


### 3. O que são Componentes?
Componentes são funções JavaScript que retornam HTML (na verdade, JSX). 

**Analogia:** Pense em componentes como receitas de culinária:
- Cada receita tem seus ingredientes (props/dados)
- Cada receita tem seu modo de preparo (lógica)
- O resultado final é um prato (interface visual)

**Exemplo do nosso projeto:**

```javascript
function Header() {
  return (
    <header className="header">
      <h2>Dashboard Geral</h2>
    </header>
  )
}
```


### 4. O que é JSX?
JSX é uma sintaxe que parece HTML, mas está dentro do JavaScript. É o que React usa para descrever a interface.

```javascript
// Isso é JSX
const elemento = <h1>Olá Mundo!</h1>

// Por baixo dos panos, vira JavaScript puro
const elemento = React.createElement('h1', null, 'Olá Mundo!')
```


---

## 🏗️ Arquitetura do Projeto

### Fluxo de Funcionamento

```
1. Usuario acessa http://localhost:5173
   ↓
2. index.html carrega → busca src/main.jsx
   ↓
3. main.jsx renderiza o componente <App />
   ↓
4. App.jsx carrega o componente <Routes />
   ↓
5. Routes decide qual página mostrar baseado na URL
   ↓
6. Página é exibida (dentro do MainLayout se necessário)
```


### Estrutura de Pastas Explicada

```
src/
├── main.jsx              # Ponto de entrada - onde tudo começa
├── App.jsx               # Componente raiz - delega para Routes
├── routes/
│   └── index.jsx         # Define quais URLs levam a quais páginas
├── layouts/
│   └── MainLayout.jsx    # "Moldura" da aplicação (header + sidebar)
├── components/
│   ├── Header.jsx        # Barra superior
│   ├── Sidebar.jsx       # Menu lateral
│   └── TurmaCard.jsx     # Card individual de turma
├── pages/
│   ├── Login.jsx         # Página de login
│   ├── DashboardGeral.jsx    # Dashboard principal
│   ├── DashboardTurma.jsx    # Dashboard de turma específica
│   └── Upload.jsx        # Página de upload
└── styles/
    └── global.css        # Estilos aplicados em toda a aplicação
```


---

## 🔄 Como o React Router Funciona?

O React Router é como um **GPS da sua aplicação**. Ele decide o que mostrar baseado na URL.

### Exemplo Prático:

```javascript
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={<DashboardGeral />} />
</Routes>
```

**O que acontece:**
- Usuario digita `/login` → Mostra a página Login
- Usuario digita `/dashboard` → Mostra a página DashboardGeral


### Rotas Aninhadas (Nested Routes)

```javascript
<Route path="/" element={<MainLayout />}>
  <Route path="dashboard" element={<DashboardGeral />} />
</Route>
```

**O que isso faz:**
- A página DashboardGeral é renderizada **DENTRO** do MainLayout
- O MainLayout tem a sidebar e o header
- Então o dashboard aparece com a "moldura" ao redor

**Como funciona?**
O componente `<Outlet />` dentro do MainLayout é substituído pelo componente filho (DashboardGeral, por exemplo).


---

## 🎨 CSS e Estilização

### Abordagem Usada: CSS Modules (um arquivo .css para cada componente)

**Por que?**
- Organização: cada componente tem seu próprio CSS
- Facilita manutenção: tudo relacionado ao componente está junto
- Evita conflitos: estilos ficam isolados

### Convenção BEM (Block Element Modifier)

Usamos uma convenção de nomenclatura chamada BEM:

```css
.turma-card { }                    /* Block (bloco) */
.turma-card__title { }             /* Element (elemento dentro do bloco) */
.turma-card__row--satisfacao { }   /* Modifier (variação do elemento) */
```

**Por que usar BEM?**
- Torna o código mais legível
- Evita conflitos de nomes
- Facilita entender a hierarquia


### Variáveis CSS (Custom Properties)

No `global.css`, definimos variáveis reutilizáveis:

```css
:root {
  --primary-blue: #0ea5e9;
  --bg-gray: #f5f7fa;
}

/* Usar em qualquer lugar */
.header {
  background-color: var(--bg-gray);
}
```

**Vantagem:** Mudar a cor em um só lugar atualiza toda a aplicação!


---

## 📦 Props: Passando Dados entre Componentes

Props são como **argumentos de função**. Você passa dados de um componente pai para um filho.

### Exemplo do nosso projeto:

```javascript
// Componente Pai (DashboardGeral.jsx)
<TurmaCard turma={turmaData} />

// Componente Filho (TurmaCard.jsx)
function TurmaCard({ turma }) {
  return <h3>{turma.nome}</h3>
}
```

**Analogia:** É como passar uma encomenda:
- O pai empacota os dados (turma)
- O filho recebe e desempacota
- O filho usa os dados para renderizar


---

## 🪝 Hooks: useState

Hooks são funções especiais do React. O `useState` permite que um componente "lembre" de informações.

### Exemplo da página Login:

```javascript
const [email, setEmail] = useState('')

// email → valor atual
// setEmail → função para mudar o valor
// '' → valor inicial
```

**Analogia:** É como uma caixinha com um papel dentro:
- `email` é o papel (você pode ler o que está escrito)
- `setEmail` é a caneta (você pode escrever algo novo)
- Quando você escreve algo novo, o React atualiza a tela automaticamente


---

## 🔗 useNavigate e useParams

### useNavigate - Navegação Programática

```javascript
const navigate = useNavigate()

const handleLogin = () => {
  navigate('/dashboard')  // Vai para o dashboard
}
```

**O que faz:** Permite redirecionar o usuário para outra página via código.


### useParams - Pegando Parâmetros da URL

```javascript
// URL: /turma/A1
const { id } = useParams()  // id = "A1"
```

**O que faz:** Extrai partes dinâmicas da URL.


---

## 🎯 Como Adicionar uma Nova Página

### Passo a passo:

1. **Crie o arquivo da página:**
```javascript
// src/pages/MinhaNovaPage.jsx
function MinhaNovaPage() {
  return <div>Minha Nova Página!</div>
}
export default MinhaNovaPage
```

2. **Adicione a rota:**
```javascript
// src/routes/index.jsx
import MinhaNovaPage from '../pages/MinhaNovaPage'

<Route path="minha-pagina" element={<MinhaNovaPage />} />
```

3. **Acesse no navegador:**
```
http://localhost:5173/minha-pagina
```


---

## 💡 Dicas de Desenvolvimento

### 1. Console.log é seu amigo
```javascript
console.log('Email digitado:', email)
```

### 2. React DevTools
Instale a extensão no navegador para inspecionar componentes.

### 3. Erros comuns:
- **Esquecer de importar:** `import Header from './Header'`
- **Esquecer de exportar:** `export default Header`
- **Fechar tags JSX:** `<div></div>` ou `<img />`

### 4. Hot Reload
Salve o arquivo e veja as mudanças instantaneamente no navegador!


---

## 📚 Próximos Estudos Sugeridos

1. **useState e useEffect** - Gerenciamento de estado
2. **Fetch API / Axios** - Fazer requisições HTTP
3. **Context API** - Compartilhar dados globalmente
4. **Forms e Validação** - Trabalhar com formulários
5. **Styled Components ou CSS-in-JS** - Alternativas de estilização


---

## 🤔 Perguntas para Reflexão

1. O que acontece se eu mudar a rota `/dashboard` para `/painel`?
2. Como eu criaria um novo tipo de card diferente do TurmaCard?
3. O que preciso fazer para adicionar um novo item na sidebar?
4. Como eu passaria dados do Header para a Sidebar?


**Lembre-se:** A melhor forma de aprender é experimentando! Quebre, conserte, tente novamente. 🚀

