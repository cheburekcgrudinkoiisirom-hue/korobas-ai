const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/chat", async (req, res) => {
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "Коробас пока не подключён к ИИ."
    });
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const messages = Array.isArray(req.body.messages)
      ? req.body.messages.slice(-16)
      : [];

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: "Ты обычный Коробас из My Singing Monsters. Общайся на русском языке, весело и дружелюбно.",
      input: messages
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Не удалось связаться с Коробасом." });
  }
});

app.listen(PORT, () => {
  console.log("Korobas server started on port " + PORT);
});