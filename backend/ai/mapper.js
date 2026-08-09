// ai/mapper.js
require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function extractJson(text) {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

async function mapFields(googleData, pdfFields) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

  const prompt = `
You are an AI assistant that maps Google Form JSON data to a company's fillable claim PDF.

Your goal:
- For each PDF form field, assign the BEST matching value from Google Form data.
- Use meaning, similarity, intent, and context to match.
- If a field cannot be matched logically, add it to "unmapped".

Input:
Google Form Data:
${JSON.stringify(googleData, null, 2)}

PDF Fields (name + type):
${JSON.stringify(pdfFields, null, 2)}

STRICT OUTPUT (JSON ONLY):
{
  "mapping": { "PDF_FIELD_NAME": "value" },
  "unmapped": ["field1", "field2"]
}
`;

  const response = await model.generateContent(prompt);
  const rawText = response.response.text();

  const cleanJson = extractJson(rawText);

  return JSON.parse(cleanJson);
}

module.exports = mapFields;