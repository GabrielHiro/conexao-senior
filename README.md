# Conexão Sênior - Plataforma de Inclusão Digital

**Slogan:** Tecnologia com Calma

## Sobre o Projeto

A Conexão Sênior é uma plataforma de inclusão digital voltada para a terceira idade. Nosso objetivo é conectar pessoas com 60+ anos a mentores especializados em tecnologia, oferecendo um aprendizado no ritmo ideal para cada pessoa.

### Modelo de Negócio

- **Tipo:** B2B/B2G (Business-to-Business / Business-to-Government)
- **Clientes:** Prefeituras, bancos, empresas e outras instituições
- **Usuários Finais:** Pessoas da terceira idade (60+ anos)
- **Diferencial:** Os usuários finais não pagam diretamente - o serviço é oferecido como benefício pelas instituições contratantes

## Arquitetura Técnica

### Stack Tecnológico

**Backend:**
- Linguagem: Go (Golang)
- Framework: Gin
- Containerização: Docker
- Deploy: Google Cloud Run (preparado)

**Frontend:**
- Framework: Next.js 14 (App Router)
- Linguagem: TypeScript
- Estilização: Tailwind CSS
- Containerização: Docker

**Infraestrutura:**
- Orquestração: Docker Compose
- Deploy: Preparado para Google Cloud Run

### Estrutura do Projeto

```
conexao-senior/
├── backend/                 # API REST em Go
│   ├── main.go             # Servidor principal
│   ├── go.mod              # Dependências Go
│   ├── go.sum              # Lock file
│   └── Dockerfile          # Containerização backend
├── frontend/               # Aplicação Next.js
│   ├── src/
│   │   ├── app/           # App Router (Next.js 14)
│   │   └── components/    # Componentes reutilizáveis
│   ├── package.json       # Dependências Node.js
│   ├── tailwind.config.js # Configuração Tailwind
│   └── Dockerfile         # Containerização frontend
├── docker-compose.yml     # Orquestração de serviços
├── README.md             # Este arquivo
└── PENDENCIAS.md         # Lista de tarefas pendentes
```

## Funcionalidades Implementadas

### Backend (API REST)

**Endpoints Disponíveis:**

- `GET /` - Health check
- `GET /api/mentores` - Lista de mentores (dados mockados)
- `GET /api/trilhas` - Trilhas de aprendizado (PIX, WhatsApp, etc.)
- `GET /api/cursos` - Lista de cursos com descrições
- `POST /api/contato` - Recebe formulários de contato de parceiros

### Frontend (Next.js)

**Páginas Implementadas:**

1. **Homepage (`/`)**
   - Hero section com slogan "Tecnologia com Calma"
   - Seção explicando o problema da exclusão digital
   - Apresentação da solução Conexão Sênior
   - Preview dos cursos mais populares

2. **Sobre Nós (`/sobre`)**
   - História da empresa
   - Valores e metodologia
   - Depoimentos de alunos (mockados)
   - Call-to-action

3. **Cursos (`/cursos`)**
   - Lista dinâmica de cursos (consome API)
   - Filtros por categoria (placeholder)
   - Cards informativos com detalhes
   - Integração com backend

4. **Para Parceiros (`/parceiros`)**
   - Explicação do modelo B2B/B2G
   - Tipos de parceiros (governos, bancos, empresas)
   - Casos de sucesso (mockados)
   - **Formulário de contato funcional** (integrado com API)

5. **Login (`/login`)**
   - Formulário de autenticação
   - **BYPASS IMPLEMENTADO:** Qualquer credencial redireciona para o painel
   - Links de ajuda e suporte
   - Informação sobre o modo de demonstração

6. **Painel do Aluno (`/painel`)**
   - Placeholder com preview das futuras funcionalidades
   - Explicação sobre o que estará disponível
   - Links para outras páginas

### Design e Acessibilidade

**Características Acessíveis Implementadas:**

- ✅ Fonte base de 18px (mínimo WCAG)
- ✅ Alto contraste de cores
- ✅ Botões grandes e espaçados (44px mínimo)
- ✅ Skip link para conteúdo principal
- ✅ Labels apropriadas em formulários
- ✅ Focus states visíveis
- ✅ Estrutura semântica HTML
- ✅ Textos alternativos em imagens

**Paleta de Cores:**
- Primária: Azul (#0ea5e9 e variações)
- Secundária: Laranja (#f59e0b e variações)
- Neutros: Escala de cinzas para textos e backgrounds

## Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados
- Portas 3000 e 8080 disponíveis

### Execução

```bash
# Clone o repositório
git clone <repository-url>
cd conexao-senior

# Execute a aplicação completa
docker-compose up --build

# Aguarde alguns minutos para o build completo
# Frontend estará disponível em: http://localhost:3000
# Backend estará disponível em: http://localhost:8080
```

### Desenvolvimento Local

**Backend:**
```bash
cd backend
go mod tidy
go run main.go
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Testando a Aplicação

1. **Acesse a homepage:** http://localhost:3000
2. **Navegue pelas páginas:** Use o menu de navegação
3. **Teste o formulário de parceiros:** Vá em "Para Parceiros" e envie o formulário
4. **Teste o bypass de login:** Vá em "Entrar" e use qualquer email/senha
5. **Veja o painel placeholder:** Após o login, você será redirecionado
6. **Teste a API diretamente:** http://localhost:8080/api/cursos

## Deploy (Preparação para Produção)

### Google Cloud Run

**Backend:**
```bash
cd backend
gcloud builds submit --tag gcr.io/[PROJECT-ID]/conexao-senior-backend
gcloud run deploy --image gcr.io/[PROJECT-ID]/conexao-senior-backend --platform managed
```

**Frontend:**
```bash
cd frontend
gcloud builds submit --tag gcr.io/[PROJECT-ID]/conexao-senior-frontend
gcloud run deploy --image gcr.io/[PROJECT-ID]/conexao-senior-frontend --platform managed
```

## Cursos Disponíveis (MVP)

1. **"Conectando Gerações: WhatsApp e Videochamadas"**
   - Duração: 4 semanas
   - Nível: Iniciante
   - Foco: Comunicação com família

2. **"Sua Rotina na Ponta dos Dedos: Apps do Dia a Dia"**
   - Duração: 6 semanas
   - Nível: Intermediário
   - Foco: Aplicativos práticos (transporte, delivery, compras)

3. **"Segurança em Primeiro Lugar: Navegue sem Medo"**
   - Duração: 3 semanas
   - Nível: Iniciante
   - Foco: Segurança digital e prevenção de golpes

## Status do Projeto

- ✅ **MVP Funcional:** Sim
- ✅ **Containerizado:** Sim
- ✅ **API Mockada:** Sim
- ✅ **Frontend Completo:** Sim
- ✅ **Bypass de Autenticação:** Sim
- ✅ **Formulário de Contato:** Funcional
- ✅ **Design Acessível:** Implementado

## Próximos Passos

Consulte o arquivo `PENDENCIAS.md` para ver a lista completa de tarefas que precisam ser implementadas nas próximas fases do projeto.

## Suporte

Para dúvidas sobre o projeto:
- **Email:** contato@conexaosenior.com.br
- **Telefone:** (11) 9999-9999

---

**Conexão Sênior - Tecnologia com Calma** 💙
