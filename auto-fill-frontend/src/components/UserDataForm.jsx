export default function UserDataForm({ userData, setUserData }) {
  return (
    <div>
      <h3>Paste Google Form Data (JSON)</h3>
      <textarea
        rows={10}
        value={userData}
        onChange={e => setUserData(e.target.value)}
        style={{ width: "100%" }}
      />
    </div>
  );
}
