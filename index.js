// index.js — Simplifit WhatsApp Webhook
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "simplifit_token";

app.use(express.json());

// ---- verificação do webhook (Meta chama ao clicar "Verificar e salvar") ----
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("✅ WEBHOOK VERIFICADO");
      return res.status(200).send(challenge); // devolve o challenge para o Meta
    }
  }
  return res.sendStatus(403);
});

// ---- recepção de mensagens do WhatsApp ----
app.post("/webhook", (req, res) => {
  try {
    // log só para inspeção
    console.log("📩 payload recebido:", JSON.stringify(req.body, null, 2));

    const entry = req.body?.entry?.[0];
    const changes = entry?.changes?.[0]?.value;
    const msg = changes?.messages?.[0];

    if (msg) {
      const from = msg.from;                          // número do usuário
      const text = msg.text?.body ?? "(não textual)"; // conteúdo
      console.log("💬 mensagem:", from, "→", text);
      // aqui depois vamos implementar a resposta/IA
    }
  } catch (err) {
    console.error("❌ erro processando webhook:", err);
  }
  // SEMPRE responder 200 para o Meta não reenviar o evento
  res.sendStatus(200);
});

// ---- rota de saúde (para testar no navegador) ----
app.get("/", (_req, res) => {
  res.send("OK - Simplifit Webhook");
});

// ---- inicia servidor ----
app.listen(PORT, () => {
  console.log(`🚀 servidor ouvindo na porta ${PORT}`);
});
