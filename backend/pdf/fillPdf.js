// pdf/fillPdf.js
const { PDFDocument } = require("pdf-lib");
const fs = require("fs");

async function fillPdf(pdfPath, mapping, outputPath) {
  const bytes = fs.readFileSync(pdfPath);
  const pdfDoc = await PDFDocument.load(bytes);

  const form = pdfDoc.getForm();

  for (const [field, value] of Object.entries(mapping)) {
    try {
      const f = form.getField(field);
      if (f.setText) f.setText(String(value));
      if (f.select) f.select(String(value));
      if (f.check && (value === true || value === "true")) f.check();
    } catch (err) {
      console.log("Skipping field:", field);
    }
  }

  const finalPdf = await pdfDoc.save();
  fs.writeFileSync(outputPath, finalPdf);
}

module.exports = fillPdf;