const express = require("express");
const app = express();

app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "simplifit_token";
const PORT = process.env.PORT || 3000;

// Verificação do webhook (Meta chama isso quando você cadastrar a URL)
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Receber mensagens do WhatsApp
app.post("/webhook", (req, res) => {
  try {
    const entry = req.body?.entry?.[0];
    const changes = entry?.changes?.[0]?.value;
    const msg = changes?.messages?.[0];

    if (msg) {
      const from = msg.from;
      const text = msg.text?.body || "(mensagem não textual)";
      console.log("Mensagem recebida de", from, "→", text);
      // Aqui depois vamos responder e integrar com a IA
    }
  } catch (e) {
    console.error("Erro ao processar webhook:", e);
  }
  res.sendStatus(200);
});

// Saude
app.get("/", (_, res) => res.send("OK - Simplifit Webhook"));

app.listen(PORT, () => {
  console.log(`Webhook ouvindo na porta ${PORT}`);
});
