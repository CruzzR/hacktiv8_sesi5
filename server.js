// Jika package.json kamu TIDAK pakai "type": "module"
const { GoogleGenerativeAI } = require("@google/generative-ai");

// JIKA package.

const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('.')); 

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    // Menggunakan gemini-1.5-flash-latest (lebih stabil daripada pro untuk tes)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    
    const result = await model.generateContent(message);
    const response = await result.response;
    res.json({ reply: response.text() });
  } catch (error) {
    console.error("Detail Error:", error.message);
    res.status(500).json({ error: "Gagal memproses AI. Cek log terminal." });
  }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));