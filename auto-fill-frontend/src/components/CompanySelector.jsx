export default function CompanySelector({ company, setCompany }) {
  const companies = [
    { id: "united_india", name: "United India" },
    { id: "hdfc_ergo", name: "HDFC Ergo" },
    { id: "icici_lombard", name: "ICICI Lombard" }
  ];

  return (
    <div>
      <h3>Select Insurance Company</h3>
      <select value={company} onChange={e => setCompany(e.target.value)}>
        <option value="">Choose...</option>
        {companies.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
    </div>
  );
}
