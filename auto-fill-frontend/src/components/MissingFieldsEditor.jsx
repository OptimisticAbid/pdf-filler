export default function MissingFieldsEditor({ missing, onFill }) {
  return (
    <div>
      <h3>Unmapped Fields (Manual Fill)</h3>
      {missing.length === 0 && <p>All set! Nothing left.</p>}
      
      {missing.map((field, i) => (
        <div key={i}>
          <label>{field}</label>
          <input 
            type="text"
            onChange={(e) => onFill(field, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
