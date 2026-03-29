# Configuração de Notificações de Vencimento

Este guia explica como configurar notificações automáticas quando uma cobrança vence usando Firebase Cloud Functions.

## Opção 1: Firebase Cloud Functions (Recomendado)

### Passo 1: Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### Passo 2: Fazer Login no Firebase

```bash
firebase login
```

### Passo 3: Inicializar Functions no Projeto

```bash
firebase init functions
```

Quando perguntado:
- Escolha o projeto Firebase que você criou
- Escolha JavaScript ou TypeScript (TypeScript é recomendado)
- Responda "Yes" para instalar dependências

### Passo 4: Criar a Função de Notificação

Edite o arquivo `functions/index.js` (ou `index.ts` se escolheu TypeScript):

```javascript
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// Configurar o transporte de email (use seu próprio serviço de email)
// Exemplo com Gmail:
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Função agendada que roda diariamente às 9:00 AM
exports.checkVencimentos = functions.pubsub
  .schedule("0 9 * * *") // Todos os dias às 9:00 AM
  .timeZone("America/Sao_Paulo")
  .onRun(async (context) => {
    try {
      const db = admin.firestore();
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);

      // Buscar cobranças que vencem hoje
      const cobrancasVencendo = await db
        .collection("cobrancas")
        .where("status", "==", "ativo")
        .get();

      const cobrancasParaNotificar = [];

      cobrancasVencendo.forEach((doc) => {
        const cobranca = doc.data();
        const dataVencimento = new Date(cobranca.dataVencimento);
        dataVencimento.setHours(0, 0, 0, 0);

        // Se vence hoje ou já venceu
        if (dataVencimento <= hoje) {
          cobrancasParaNotificar.push({
            id: doc.id,
            ...cobranca,
          });
        }
      });

      // Enviar notificações
      for (const cobranca of cobrancasParaNotificar) {
        const usuario = await admin.auth().getUser(cobranca.userId);

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: usuario.email,
          subject: `⚠️ Cobrança Vencida - ${cobranca.nome}`,
          html: `
            <h2>Cobrança Vencida</h2>
            <p>Olá,</p>
            <p>A cobrança a seguir venceu:</p>
            <ul>
              <li><strong>Pessoa:</strong> ${cobranca.nome}</li>
              <li><strong>Data de Vencimento:</strong> ${new Date(
                cobranca.dataVencimento
              ).toLocaleDateString("pt-BR")}</li>
              <li><strong>Valor Original:</strong> R$ ${cobranca.valorOriginal.toFixed(
                2
              )}</li>
              <li><strong>Valor com Juros:</strong> R$ ${cobranca.valorComJuros.toFixed(
                2
              )}</li>
              <li><strong>Taxa de Juros:</strong> ${cobranca.taxaJuros}%</li>
            </ul>
            <p>Acesse o app para mais detalhes.</p>
            <p>Atenciosamente,<br/>Juros App</p>
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log(`Email enviado para ${usuario.email}`);
      }

      return null;
    } catch (error) {
      console.error("Erro ao verificar vencimentos:", error);
      return null;
    }
  });
```

### Passo 5: Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na pasta `functions/`:

```env
EMAIL_USER=seu_email@gmail.com
EMAIL_PASSWORD=sua_senha_de_app
```

**Nota:** Para Gmail, use uma [Senha de App](https://support.google.com/accounts/answer/185833), não sua senha regular.

### Passo 6: Deploy da Função

```bash
firebase deploy --only functions
```

## Opção 2: Usar Serviço Terceiro (SendGrid, Twilio, etc.)

Se preferir não usar Cloud Functions, você pode usar serviços como:

### SendGrid

1. Crie uma conta em [SendGrid](https://sendgrid.com/)
2. Obtenha sua API key
3. Use a API deles para enviar emails

Exemplo com Node.js:

```javascript
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: "usuario@email.com",
  from: "seu_email@email.com",
  subject: "Cobrança Vencida",
  html: "<strong>Sua cobrança venceu</strong>",
};

sgMail.send(msg);
```

### Twilio

Para enviar SMS:

```javascript
const twilio = require("twilio");
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

client.messages.create({
  body: "Sua cobrança venceu!",
  from: process.env.TWILIO_PHONE_NUMBER,
  to: "+55 11 99999-9999",
});
```

## Opção 3: Notificações no App (Sem Backend)

Se quiser notificações apenas no app (sem email), você pode:

1. Usar `localStorage` para armazenar cobranças
2. Verificar diariamente ao abrir o app
3. Mostrar um toast ou modal

Exemplo:

```typescript
useEffect(() => {
  const cobrancasVencidas = cobrancas.filter(
    (c) => c.status === "vencido" && !localStorage.getItem(`notificado_${c.id}`)
  );

  cobrancasVencidas.forEach((c) => {
    toast.warning(`Cobrança vencida: ${c.nome}`);
    localStorage.setItem(`notificado_${c.id}`, "true");
  });
}, [cobrancas]);
```

## Testando as Notificações

### Para Cloud Functions

1. Altere a hora da função agendada para alguns minutos no futuro
2. Deploy novamente
3. Aguarde a execução
4. Verifique os logs:

```bash
firebase functions:log
```

### Para Serviços Terceiros

Teste manualmente chamando a API:

```bash
curl -X POST https://api.sendgrid.com/v3/mail/send \
  -H "Authorization: Bearer $SENDGRID_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"personalizations":[{"to":[{"email":"seu_email@email.com"}]}],"from":{"email":"seu_email@email.com"},"subject":"Teste","content":[{"type":"text/plain","value":"Teste"}]}'
```

## Troubleshooting

### Erro: "Permission denied" ao fazer deploy

```bash
firebase login
firebase projects:list
firebase use seu_project_id
```

### Função não está sendo executada

1. Verifique os logs:
```bash
firebase functions:log
```

2. Verifique a hora do servidor (timezone)

3. Verifique se a função foi deployada:
```bash
firebase functions:list
```

### Emails não estão sendo enviados

1. Verifique as credenciais de email
2. Verifique se o firewall não está bloqueando
3. Para Gmail, use Senha de App, não a senha regular

## Próximos Passos

1. Configure a opção de notificação que preferir
2. Teste com uma cobrança de teste
3. Ajuste a frequência e horário das notificações conforme necessário
4. Considere adicionar notificações de aviso (ex: 3 dias antes do vencimento)

## Recursos Úteis

- [Firebase Cloud Functions Documentation](https://firebase.google.com/docs/functions)
- [Firebase Scheduled Functions](https://firebase.google.com/docs/functions/schedule-functions)
- [Nodemailer Documentation](https://nodemailer.com/)
- [SendGrid Documentation](https://docs.sendgrid.com/)
- [Twilio Documentation](https://www.twilio.com/docs)
