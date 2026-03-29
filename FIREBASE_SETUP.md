# Configuração do Firebase - Juros App

Este guia ajuda você a configurar o Firebase para o app de controle de juros.

## Passo 1: Criar um Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Criar projeto"
3. Digite um nome para o projeto (ex: "juros-app")
4. Siga as instruções até criar o projeto

## Passo 2: Ativar Autenticação por Email/Senha

1. No Firebase Console, vá para **Authentication** (Autenticação)
2. Clique na aba **Sign-in method** (Método de login)
3. Clique em **Email/Password** (Email e Senha)
4. Ative o método e salve

## Passo 3: Criar Banco de Dados Firestore

1. No Firebase Console, vá para **Firestore Database**
2. Clique em **Criar banco de dados**
3. Escolha **Iniciar no modo de teste** (para desenvolvimento)
4. Selecione a localização mais próxima
5. Clique em **Criar**

### Regras de Segurança do Firestore

Após criar o banco, vá para a aba **Rules** e substitua pelo seguinte código:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir que usuários autenticados leiam e escrevam seus próprios dados
    match /cobrancas/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## Passo 4: Obter Credenciais do Firebase

1. No Firebase Console, clique no ícone de engrenagem (⚙️) no canto superior esquerdo
2. Selecione **Project settings** (Configurações do projeto)
3. Vá para a aba **General** (Geral)
4. Procure por **Your apps** (Seus apps)
5. Clique em **Add app** (Adicionar app) → **Web** (Web)
6. Registre o app com um nome (ex: "juros-app-web")
7. Copie o objeto de configuração Firebase

## Passo 5: Configurar Variáveis de Ambiente

1. Crie um arquivo `.env.local` na raiz do projeto (ao lado de `package.json`)
2. Adicione as seguintes variáveis com os valores do seu Firebase:

```env
VITE_FIREBASE_API_KEY=sua_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

3. Salve o arquivo

## Passo 6: Reiniciar o Servidor

Após adicionar as variáveis de ambiente, reinicie o servidor de desenvolvimento:

```bash
# Se estiver rodando, pressione Ctrl+C para parar
# Depois execute:
pnpm dev
```

## Passo 7: Testar a Autenticação

1. Abra o app no navegador (http://localhost:3000)
2. Clique em "Criar conta"
3. Digite um email e senha
4. Clique em "Criar Conta"
5. Se funcionar, você será redirecionado para o dashboard

## Estrutura do Firestore

O app criará automaticamente a seguinte estrutura:

```
cobrancas/
├── {documentId}
│   ├── userId: string (ID do usuário)
│   ├── nome: string (Nome da pessoa)
│   ├── dataPegou: string (Data em ISO format)
│   ├── dataVencimento: string (Data em ISO format)
│   ├── valorOriginal: number
│   ├── taxaJuros: number (percentual)
│   ├── valorComJuros: number
│   ├── status: string ("ativo" | "vencido" | "pago")
│   ├── criadoEm: string (Data em ISO format)
│   └── atualizadoEm: string (Data em ISO format)
```

## Notificações de Vencimento

Para receber notificações quando uma cobrança vencer, você pode:

1. **Usar Firebase Cloud Functions** (recomendado para produção)
2. **Usar serviços terceiros** como SendGrid, Twilio, ou Firebase Cloud Messaging

Consulte a documentação do Firebase para mais detalhes sobre Cloud Functions.

## Troubleshooting

### "Cannot find module '@/lib/firebase'"
- Certifique-se de que o arquivo `client/src/lib/firebase.ts` existe
- Verifique se as variáveis de ambiente estão configuradas corretamente

### "Auth not initialized"
- Verifique se as credenciais do Firebase estão corretas no `.env.local`
- Reinicie o servidor de desenvolvimento

### "Permission denied" ao criar cobrança
- Verifique as regras de segurança do Firestore
- Certifique-se de que está autenticado

## Próximos Passos

Após configurar o Firebase, você pode:

1. Testar a criação de cobranças
2. Configurar notificações de vencimento
3. Fazer deploy da aplicação
4. Adicionar mais funcionalidades (relatórios, gráficos, etc.)
