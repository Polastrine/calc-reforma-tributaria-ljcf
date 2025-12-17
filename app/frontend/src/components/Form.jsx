import { useState } from 'react';
import { simular } from '../service/calculator';
import './Form.css';

function Form() {
  const [file, setFile] = useState(null);
  const [cbs, setCbs] = useState("");
  const [ibs, setIbs] = useState("");

  const uploadFile = async () => {
    const form = new FormData();
    form.append("file", file);
    if (cbs) form.append("cbs", cbs);
    if (ibs) form.append("ibs", ibs);

    const blob = await simular(form);
    const url = window.URL.createObjectURL(blob);
    window.open(url);
  };

  return (
    <div className="form-container">
      <h1 className="form-title">Calculadora de Reforma Tributária</h1>
      <div className="form-content">
        <div className="form-group">
          <label htmlFor="file-input" className="file-label">
            {file ? file.name : 'Selecione um arquivo'}
          </label>
          <input 
            id="file-input"
            type="file" 
            onChange={e => setFile(e.target.files[0])}
            className="file-input"
          />
        </div>
        
        <div className="form-group">
          <input 
            type="number"
            placeholder="CBS (%)" 
            onChange={e => setCbs(e.target.value)}
            className="form-input"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <input 
            type="number"
            placeholder="IBS (%)" 
            onChange={e => setIbs(e.target.value)}
            className="form-input"
            step="0.01"
          />
        </div>
        
        <button 
          onClick={uploadFile}
          className="submit-button"
          disabled={!file}
        >
          Simular
        </button>
      </div>
    </div>
  );
}

export default Form;