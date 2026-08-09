import { useState } from "react";
import CompanySelector from "./components/CompanySelector";
import UserDataForm from "./components/UserDataForm";
import MissingFieldsEditor from "./components/MissingFieldsEditor";
import { API } from "./api";

export default function App() {
  const [company, setCompany] = useState("");
  const [userData, setUserData] = useState("{}");
  const [pdfUrl, setPdfUrl] = useState("");
  const [missing, setMissing] = useState([]);
  const [manualValues, setManualValues] = useState({});

  const generatePdf = async () => {
    const res = await API.post("/fill", {
      company,
      userData: JSON.parse(userData)
    });

    setPdfUrl("http://localhost:4000" + res.data.downloadUrl);
    setMissing(res.data.unmapped);
  };

  const applyManualFixes = async () => {
    const res = await API.post("/fill", {
      company,
      userData: { ...JSON.parse(userData), ...manualValues }
    });

    setPdfUrl("http://localhost:4000" + res.data.downloadUrl);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Claim Form Auto-Filler</h1>

      <CompanySelector company={company} setCompany={setCompany} />
      <UserDataForm userData={userData} setUserData={setUserData} />

      <button onClick={generatePdf}>Generate Auto-Filled PDF</button>

      {pdfUrl && (
        <div style={{ marginTop: "20px" }}>
          <a href={pdfUrl} download>
            <button>Download Filled PDF</button>
          </a>
        </div>
      )}

      <MissingFieldsEditor
        missing={missing}
        onFill={(field, value) =>
          setManualValues({ ...manualValues, [field]: value })
        }
      />

      {missing.length > 0 && (
        <button onClick={applyManualFixes}>
          Apply Manual Fixes + Re-Generate PDF
        </button>
      )}
    </div>
  );
}