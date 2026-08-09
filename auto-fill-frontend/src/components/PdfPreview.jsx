import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

// FIX: Use the correct worker for react-pdf

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

export default function PdfPreview({ pdfUrl }) {
  const [numPages, setNumPages] = useState(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Filled PDF Preview</h3>

      {!pdfUrl && <p>No PDF generated yet.</p>}

      {pdfUrl && (
        <div style={{ border: "1px solid #444", padding: "10px" }}>
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<p>Loading PDF…</p>}
            error={<p>Failed to load PDF preview.</p>}
          >
            {/* Render all pages */}
            {Array.from(new Array(numPages), (el, index) => (
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                scale={1.2}
              />
            ))}
          </Document>
        </div>
      )}
    </div>
  );
}