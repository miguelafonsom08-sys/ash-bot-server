
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.AIzaSyDiFyi4ur--uBP8jPSCUWZ1Sb5fhNZHJPM
);

app.post("/chat", async (req, res) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(
      req.body.message
    );

    res.json({
      reply: result.response.text()
    });

  } catch (error) {
    res.status(500).json({
      error: "Erro ao conversar com o Gemini"
    });
  }
});

app.get("/", (req, res) => {
  res.send("ASH BOT 5.1 ONLINE!");
});

app.listen(process.env.PORT || 3000);
