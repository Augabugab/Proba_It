import { useState } from 'react';

export default function AddVlog({ onAddVlog }) {
  const [vlogTitle, setVlogTitle] = useState('');
  const [vlogCategory, setVlogCategory] = useState('Tutorial');
  const [vlogDescription, setVlogDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!vlogTitle.trim()) {
      return;
    }
    onAddVlog({
      title: vlogTitle,
      category: vlogCategory,
      description: vlogDescription,
    });
  }

  return (
    <div className="blue-card wide-card">
      <h2>Adauga un vlog nou</h2>
      <form className="add-vlog-layout" onSubmit={handleSubmit}>
        <div className="preview-box">
          <p>Previzualizare vlog</p>
          <strong>{vlogTitle || 'Titlul vlogului tau'}</strong>
          <span>Categorie: {vlogCategory}</span>
        </div>

        <div className="stack-form">
          <input
            type="text"
            placeholder="Titlu vlog"
            value={vlogTitle}
            onChange={(e) => setVlogTitle(e.target.value)}
          />
          <select
            value={vlogCategory}
            onChange={(e) => setVlogCategory(e.target.value)}
          >
            <option value="Tutorial">Tutorial</option>
            <option value="Workshop">Workshop</option>
            <option value="Setup">Setup</option>
          </select>
          <textarea
            rows="4"
            placeholder="Descriere vlog"
            value={vlogDescription}
            onChange={(e) => setVlogDescription(e.target.value)}
          />
          <button type="submit" className="dark-btn">
            Publica vlog
          </button>
        </div>
      </form>
    </div>
  );
}