// routes/fill.js
const express = require("express");
const path = require("path");
const extractFields = require("../pdf/extractFields");
const mapFields = require("../ai/mapper");
const fillPdf = require("../pdf/fillPdf");

const router = express.Router();

router.post("/fill", async (req, res) => {
  try {
    const { company, userData } = req.body;

    const pdfPath = path.join(__dirname, "..", "claim-forms", `${company}.pdf`);
    const outputPath = path.join(__dirname, "..", "output", `${company}_filled.pdf`);

    const pdfFields = await extractFields(pdfPath);

    const aiResult = await mapFields(userData, pdfFields);

    await fillPdf(pdfPath, aiResult.mapping, outputPath);

    res.json({
      status: "success",
      downloadUrl: `/output/${company}_filled.pdf`,
      unmapped: aiResult.unmapped
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fill PDF" });
  }
});

module.exports = router;