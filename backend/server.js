import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import { extractText } from "./pdfParser.js";
import Groq from "groq-sdk";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
const upload = multer();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// SAFE JSON PARSER
function safeJSON(str) {
  try {
    return JSON.parse(str);
  } catch (err) {
    const match = str.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Model returned invalid JSON");
  }
}

app.post("/check", upload.single("pdf"), async (req, res) => {
  try {
    const buffer = req.file.buffer;
    const rules = JSON.parse(req.body.rules);
    const text = await extractText(buffer);

    const results = [];

    for (let rule of rules) {
      const prompt = `
You MUST return ONLY valid JSON. No explanation outside JSON.

Document Text:
${text}

Rule: "${rule}"

Return JSON EXACTLY like this:

{
  "rule": "string",
  "status": "pass" or "fail",
  "evidence": "string",
  "reasoning": "string",
  "confidence": 0-100
}
`;

      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant", 
        messages: [{ role: "user", content: prompt }],
        temperature: 0
      });

      const raw = completion.choices[0].message.content;
      const json = safeJSON(raw);

      results.push(json);
    }

    res.json(results);

  } catch (e) {
    console.error(e);
    res.status(500).json({ error: true, message: e.message });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));
