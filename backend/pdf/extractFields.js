
const { PDFDocument } = require("pdf-lib");
const fs = require("fs");

async function extractFields(pdfPath) {
  const bytes = fs.readFileSync(pdfPath);
  const pdfDoc = await PDFDocument.load(bytes);

  const form = pdfDoc.getForm();
  const fields = form.getFields();

  return fields.map(field => ({
    name: field.getName(),
    type: field.constructor.name
  }));
}

module.exports = extractFields;