const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/chat", async (req, res) => {
  try {
    const messages = Array.isArray(req.body.messages)
      ? req.body.messages.slice(-16)
      : [];

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: `
Ты — Коробас из My Singing Monsters.
Ты обычный Коробас, не эпический и не редкий.
Общайся на русском языке.
Будь весёлым, дружелюбным, немного смешным.
Отвечай естественно, учитывай контекст разговора.
Не повторяй одну и ту же фразу постоянно.
Не утверждай, что ты настоящий монстр.
`,
      input: messages
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Не удалось связаться с Коробасом. Попробуй позже."
    });
  }
});

app.listen(PORT, () => {
  console.log("Korobas server started on port " + PORT);
});