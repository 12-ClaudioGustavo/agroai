# 🌱 AgroIA Angola

Plataforma de agricultura inteligente para pequenos produtores em Angola - uma solução sustentável e inclusiva com IA offline para zonas rurais.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Stack Tecnológico](#stack-tecnológico)
- [Arquitetura](#arquitetura)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Execução](#execução)
- [Testes](#testes)
- [Deploy](#deploy)
- [Ética e Sustentabilidade](#ética-e-sustentabilidade)
- [Contribuição](#contribuição)
- [Licença](#licença)

## 🎯 Visão Geral

O AgroIA Angola é uma plataforma inovadora de agricultura inteligente projetada especificamente para pequenos produtores angolanos. A plataforma diferencia-se de soluções similares como Agripredict focando em:

- **Culturas Angolanas Específicas**: Milho, Mandioca e Café
- **IA Offline**: Funciona sem conexão à internet em zonas rurais
- **Colaboração em Tempo Real**: Fórum comunitário com Socket.io
- **Mapa Geolocalizado**: Marcadores para todas as províncias de Angola
- **Sustentabilidade**: Recomendações ecológicas com métricas de impacto
- **Inclusão Digital**: Suporte para Português Angolano e Kimbundu
- **Soberania de Dados**: Dados armazenados em conformidade com regulamentos angolanos

## ✨ Funcionalidades

### 1. 📸 Análise de Plantas com IA Offline
- Upload ou captura de fotos via câmara
- Detecção de pragas e doenças usando TensorFlow.js
- Classificação para: lagartas no milho, fungos na mandioca, ferrugem/seca no café
- Recomendações sustentáveis personalizadas
- Métricas de impacto ambiental (água poupada, carbono evitado)

### 2. 💬 Fórum Comunitário em Tempo Real
- Publicações e respostas em tempo real
- Filtragem por província
- Sistema de likes e denúncias
- Moderação anti-desinformação
- Integração com Socket.io

### 3. 🗺️ Mapa Colaborativo Interativo
- Mapa de todas as 18 províncias de Angola
- Marcadores de risco, sucesso e alertas
- Camadas de produtividade e climáticas
- Integração com OpenStreetMap e Leaflet

### 4. 📊 Painel Personalizado
- Histórico de análises com gráficos
- Tendências mensais por província
- Métricas de sustentabilidade
- Alertas proativos via WhatsApp/SMS
- Relatórios de impacto ambiental

### 5. 🌤️ Integração Meteorológica
- Dados em tempo real do OpenWeatherMap
- Previsão adaptada por província
- Recomendações baseadas no clima
- Integração simulada com INAMET

### 6. 🔐 Autenticação Segura
- JWT com refresh tokens
- bcrypt para hash de senhas
- Controle de acesso baseado em roles (USER/ADMIN)
- Consentimento explícito para dados geolocalizados

## 🛠 Stack Tecnológico

### Frontend
- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool
- **React Router** - Rotas
- **TanStack Query** - Gestão de estado assíncrono
- **Zod** - Validação de schemas
- **i18next** - Internacionalização (PT-AO, Kimbundu)
- **TailwindCSS** - Estilização
- **Chart.js** - Gráficos
- **Leaflet** - Mapas
- **TensorFlow.js** - IA offline

### Backend
- **Node.js 20+** - Runtime
- **Fastify** - Framework web (alto desempenho)
- **Prisma ORM** - ORM para PostgreSQL
- **Supabase** - PostgreSQL gerenciado na nuvem
- **Socket.io** - WebSockets em tempo real
- **JWT** - Autenticação
- **bcrypt** - Hash de senhas
- **Swagger** - Documentação de API

### AI/ML
- **TensorFlow.js** - Deep learning no browser
- **MobileNet** - Modelo pré-treinado para classificação
- **Fine-tuning** - Adaptação para pragas angolanas

### DevOps
- **TurboRepo** - Monorepo management
- **Docker** - Containerização
- **GitHub Actions** - CI/CD
- **Jest** - Testes
- **ESLint/Prettier** - Linting e formatação

## 🏗 Arquitetura

```mermaid
graph TB
    subgraph "Frontend"
        A[React 19 + Vite]
        B[TanStack Query]
        C[i18next]
        D[Leaflet]
        E[Chart.js]
        F[TensorFlow.js]
    end
    
    subgraph "Backend"
        G[Fastify Server]
        H[Prisma ORM]
        I[Socket.io]
        J[JWT Auth]
    end
    
    subgraph "Database"
        K[PostgreSQL]
    end
    
    subgraph "AI Package"
        L[TensorFlow.js Models]
        M[Image Processing]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    A --> G
    F --> L
    G --> H
    G --> I
    G --> J
    H --> K
    I --> A
```

### Estrutura de Monorepo

```
agroai/
├── apps/
│   ├── backend/          # API Fastify + Prisma
│   │   ├── src/
│   │   │   ├── routes/   # Rotas da API
│   │   │   ├── plugins/  # Plugins Fastify
│   │   │   └── server.ts
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   └── package.json
│   └── frontend/         # React 19 + Vite
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── hooks/
│       │   └── i18n.ts
│       └── package.json
├── packages/
│   ├── shared/           # Tipos e schemas compartilhados
│   │   ├── src/
│   │   │   ├── types.ts
│   │   │   ├── schemas.ts
│   │   │   └── constants.ts
│   │   └── package.json
│   └── ai/               # TensorFlow.js para IA offline
│       ├── src/
│       │   ├── models.ts
│       │   ├── analyzer.ts
│       │   ├── utils.ts
│       │   └── training/
│       └── package.json
├── package.json          # Root package.json
├── turbo.json           # TurboRepo config
├── docker-compose.yml
├── Dockerfile
└── README.md
```

## 📦 Instalação

### Pré-requisitos

- Node.js >= 20.0.0
- npm >= 10.0.0
- Conta no Supabase (grátis)
- Git

### Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/agroia-angola.git
cd agroia-angola
```

### Instalar Dependências

```bash
npm install
```

Isso instalará dependências para todos os pacotes no monorepo.

## ⚙️ Configuração

### Variáveis de Ambiente

Crie o arquivo `apps/backend/.env`:

```env
# Database (Supabase)
DATABASE_URL="postgresql://postgres:[SUA-SENHA]@db.[SEU-PROJECT-REF].supabase.co:5432/postgres"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV="development"

# CORS
CORS_ORIGIN="http://localhost:5173"

# OpenWeatherMap API
OPENWEATHER_API_KEY="your-openweather-api-key"

# Twilio (para alertas WhatsApp/SMS)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="+1234567890"
```

Crie o arquivo `apps/frontend/.env`:

```env
VITE_API_URL=http://localhost:3001
VITE_SOCKET_URL=http://localhost:3001
```

### Configuração do Supabase

1. Crie uma conta gratuita em [supabase.com](https://supabase.com)
2. Crie um novo projeto chamado `agroia-angola`
3. Obtenha a **Connection String** em Settings → Database
4. Atualize o `DATABASE_URL` no `apps/backend/.env` com sua string de conexão

Para instruções detalhadas, veja [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md).

### Configuração do Banco de Dados

```bash
cd apps/backend
npx prisma generate
npx prisma db push
npx prisma db seed
```

**Nota**: Com Supabase, use `db push` em vez de `migrate dev`.

## 🚀 Execução

### Desenvolvimento

Iniciar backend e frontend simultaneamente:

```bash
npm run dev
```

Ou separadamente:

```bash
# Backend
npm run dev:back

# Frontend (em outro terminal)
npm run dev:front
```

Acesse:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/docs

### Produção

```bash
# Build de todos os pacotes
npm run build

# Iniciar backend
cd apps/backend && npm start

# Frontend (build estático)
cd apps/frontend && npm run preview
```

## 🧪 Testes

### Executar Todos os Testes

```bash
npm test
```

### Testes do Backend

```bash
cd apps/backend
npm test
```

### Testes do Frontend

```bash
cd apps/frontend
npm test
```

### Cobertura de Testes

O projeto mantém cobertura >70% configurada em Jest.

## 🌐 Deploy

### Vercel (Frontend)

```bash
cd apps/frontend
npm install -g vercel
vercel
```

### Railway/Render (Backend Full-stack)

```bash
# Instalar CLI
npm install -g @railway/cli

# Login e deploy
railway login
railway init
railway up
```

### Docker

```bash
# Build e executar com Docker Compose
docker-compose up -d

# Acessar em http://localhost
```

### Deploy Manual

1. **Build do backend**:
   ```bash
   cd apps/backend
   npm run build
   ```

2. **Build do frontend**:
   ```bash
   cd apps/frontend
   npm run build
   ```

3. **Configurar variáveis de ambiente** no servidor

4. **Executar**:
   ```bash
   cd apps/backend
   NODE_ENV=production npm start
   ```

5. **Servir frontend** com nginx ou similar

## 🌱 Ética e Sustentabilidade

### Privacidade e Consentimento

- **GDPR-inspired**: Implementação de consentimento explícito
- **Anonimização**: Fotos armazenadas anonimamente para treino de IA
- **Soberania de Dados**: Dados armazenados em servidores conformes com Angola
- **Minimização**: Coleta apenas de dados essenciais

### Sustentabilidade Ambiental

- **Recomendações Ecológicas**: Foco em pesticidas orgânicos (neem)
- **Métricas de Impacto**: Rastreamento de água poupada, carbono evitado
- **Relatórios**: "Esta recomendação reduziu uso de água em 15%"
- **Eficiência**: IA offline reduz consumo de energia na nuvem

### Inclusão Digital

- **Suporte Offline**: Funciona sem internet em zonas rurais
- **Multi-idioma**: Português Angolano e Kimbundu
- **Mobile-first**: Otimizado para dispositivos low-end
- **Acessibilidade**: WCAG 2.1 compliance

### Ética em IA

- **Transparência**: Explicação clara de como a IA funciona
- **Não-discriminação**: Treino com dados diversos de Angola
- **Accountability**: Logs de decisões da IA
- **Auditoria**: Processo para revisão de bias

## 📊 Métricas de Sustentabilidade

O sistema calcula automaticamente:

- **Água Poupada**: Estimada baseada em recomendações de irrigação
- **Carbono Evitado**: Calculado pela redução de químicos
- **Redução Química**: Percentual de pesticidas sintéticos evitados

Exemplo de relatório:
> "Esta análise poupou 50L de água, evitou 2.5kg de CO2 e reduziu uso de químicos em 100%"

## 🔮 Melhorias Futuras

### Curto Prazo
- [ ] Integração com API real do INAMET
- [ ] Expansão para mais culturas (feijão, amendoim)
- [ ] App nativo com React Native + Expo
- [ ] Sistema de notificações push

### Médio Prazo
- [ ] Integração com APIs governamentais angolanas
- [ ] Dataset maior para treino de IA (1000+ imagens)
- [ ] Auditoria de bias em IA por género/região
- [ ] Integração com WhatsApp Business API oficial

### Longo Prazo
- [ ] Sistema de pagamentos para produtores
- [ ] Marketplace de produtos agrícolas
- [ ] Parcerias com cooperativas
- [ ] Expansão para outros países PALOP

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Código de Conduta

- Respeito e inclusão
- Comunicação em Português ou Inglês
- Documentação clara para mudanças
- Testes para novas funcionalidades

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👥 Equipe

- **Desenvolvimento**: Equipe AgroIA Angola
- **Consultoria**: Especialistas em agricultura angolana
- **Apoio**: Comunidade de desenvolvedores

## 📞 Contato

- **Email**: contato@agroia.ao
- **Website**: https://agroia.ao
- **Discord**: [Comunidade Discord]

## 🙏 Agradecimentos

- Comunidade de agricultores angolanos pelos testes e feedback
- INAMET pelos dados meteorológicos (simulação)
- Equipes de projetos similares pela inspiração
- Comunidade open-source pelas ferramentas

## 📚 Recursos

- [Documentação da API](http://localhost:3001/docs)
- [Guia de Deploy](./docs/DEPLOY.md)
- [Guia de IA](./docs/AI.md)
- [Guia de Sustentabilidade](./docs/SUSTAINABILITY.md)

---

**Feito com 💚 para os agricultores de Angola**

*Este projeto foi desenvolvido para apresentação no ANGOTIC 2026*
