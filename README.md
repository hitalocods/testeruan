# Juros App - Gerenciador de Cobranças

Uma aplicação web responsiva para calcular, gerenciar e acompanhar cobranças com juros. Desenvolvida com React, Firebase e Tailwind CSS.

## Características

- **Autenticação Simples**: Login e cadastro com email/senha via Firebase Authentication
- **Cálculo Automático de Juros**: Calcula juros simples com taxa mínima de 20%
- **Gerenciamento de Cobranças**: Adicione, visualize, edite e delete cobranças
- **Status Visual**: Indicadores visuais para cobranças ativas, vencidas e pagas
- **Responsivo**: Funciona perfeitamente em mobile, tablet e desktop
- **Persistência**: Dados salvos no Firebase Firestore
- **Notificações**: Alertas para cobranças vencidas (em desenvolvimento)

## Tecnologias

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Backend**: Firebase (Authentication + Firestore)
- **Routing**: Wouter
- **Notifications**: Sonner

## Instalação

### Pré-requisitos

- Node.js 18+ instalado
- pnpm ou npm
- Uma conta Firebase (gratuita)

### Passos

1. Clone o repositório ou extraia os arquivos do projeto

2. Instale as dependências:
```bash
cd juros-app
pnpm install
```

3. Configure o Firebase (veja [FIREBASE_SETUP.md](./FIREBASE_SETUP.md))

4. Inicie o servidor de desenvolvimento:
```bash
pnpm dev
```

5. Abra o navegador e acesse: `http://localhost:3000`

## Como Usar

### Criar uma Conta

1. Clique em "Criar conta"
2. Digite seu email e uma senha
3. Clique em "Criar Conta"

### Adicionar uma Cobrança

1. No dashboard, clique em "Nova Cobrança"
2. Preencha os dados:
   - **Nome da Pessoa**: Nome de quem pegou emprestado
   - **Data que Pegou**: Quando o empréstimo foi feito
   - **Data de Vencimento**: Quando o empréstimo vence
   - **Valor (R$)**: Valor do empréstimo
   - **Taxa de Juros (%)**: Percentual de juros (mínimo 20%)
3. Clique em "Adicionar Cobrança"

### Visualizar Cobranças

O dashboard mostra:

- **Total Ativo**: Soma de todas as cobranças não vencidas
- **Total Vencido**: Soma de todas as cobranças vencidas
- **Total Pago**: Soma de todas as cobranças pagas

Cada cobrança exibe:
- Nome da pessoa
- Data de início e vencimento
- Dias restantes (se ativo)
- Valor original
- Valor de juros
- Valor total com juros
- Status (Ativo, Vencido, Pago)

### Marcar como Pago

Clique no ícone de verificação (✓) na cobrança para marcá-la como paga.

### Deletar uma Cobrança

Clique no ícone de lixeira (🗑️) para deletar uma cobrança.

## Cálculo de Juros

O app usa a fórmula de **juros simples**:

```
Montante = Principal × (1 + (Taxa × Tempo))
```

Onde:
- **Principal**: Valor inicial do empréstimo
- **Taxa**: Percentual de juros (em decimal, ex: 0.20 para 20%)
- **Tempo**: Dias entre a data de início e vencimento, dividido por 365

**Exemplo:**
- Valor: R$ 1.000,00
- Taxa: 20% ao ano
- Período: 30 dias
- Juros: 1.000 × 0.20 × (30/365) = R$ 16,44
- Total: R$ 1.016,44

## Estrutura do Projeto

```
juros-app/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth.tsx          # Página de login/cadastro
│   │   │   └── Dashboard.tsx     # Dashboard principal
│   │   ├── components/
│   │   │   └── FormularioCobranca.tsx  # Formulário de cobranças
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx   # Contexto de autenticação
│   │   ├── lib/
│   │   │   ├── firebase.ts       # Configuração do Firebase
│   │   │   ├── types.ts          # Tipos TypeScript
│   │   │   └── calculos.ts       # Funções de cálculo
│   │   ├── App.tsx               # Componente principal
│   │   └── index.css             # Estilos globais
│   └── index.html
├── FIREBASE_SETUP.md             # Guia de configuração do Firebase
└── README.md                      # Este arquivo
```

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com:

```env
VITE_FIREBASE_API_KEY=sua_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

Veja [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) para instruções detalhadas.

## Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview da build de produção
pnpm preview

# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format
```

## Deployment

### Opção 1: Manus Hosting (Recomendado)

O projeto está pronto para ser publicado na plataforma Manus. Clique no botão "Publish" na interface.

### Opção 2: Vercel

1. Faça push do código para um repositório GitHub
2. Conecte o repositório no Vercel
3. Configure as variáveis de ambiente
4. Deploy automático

### Opção 3: Netlify

1. Faça push do código para um repositório GitHub
2. Conecte o repositório no Netlify
3. Configure as variáveis de ambiente
4. Deploy automático

## Notificações de Vencimento

Para receber notificações quando uma cobrança vencer, você pode usar:

1. **Firebase Cloud Functions**: Executar funções serverless
2. **Serviços terceiros**: SendGrid, Twilio, etc.

Consulte [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) para mais detalhes.

## Roadmap

- [ ] Notificações por email de vencimento
- [ ] Relatórios e gráficos
- [ ] Exportar dados para CSV/Excel
- [ ] Modo escuro
- [ ] Suporte a múltiplas moedas
- [ ] App mobile nativa

## Troubleshooting

### Erro: "Cannot find module '@/lib/firebase'"

Certifique-se de que o arquivo `client/src/lib/firebase.ts` existe e as variáveis de ambiente estão configuradas.

### Erro: "Auth not initialized"

Verifique se as credenciais do Firebase estão corretas no `.env.local` e reinicie o servidor.

### Erro: "Permission denied" ao criar cobrança

Verifique as regras de segurança do Firestore e certifique-se de que está autenticado.

## Suporte

Para dúvidas ou problemas:

1. Verifique o [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
2. Consulte a [documentação do Firebase](https://firebase.google.com/docs)
3. Abra uma issue no repositório

## Licença

MIT

## Autor

Desenvolvido com ❤️ para gerenciar cobranças de forma simples e eficiente.
