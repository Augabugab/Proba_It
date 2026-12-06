import { useState } from 'react';

export default function VlogList({ vlogs, onOpenVlog }) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toate');

  const filteredVlogs = vlogs.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Toate' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.author.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-box">
      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Cauta dupa titlu sau autor..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <div className="filters">
          {['Toate', 'Workshop', 'Setup', 'Tutorial'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                selectedCategory === cat ? 'filter-btn active' : 'filter-btn'
              }
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="vlog-grid">
        {filteredVlogs.map((vlog) => (
          <div key={vlog.id} className="vlog-card">
            <div className="vlog-thumb" onClick={() => onOpenVlog(vlog)}>
              <span>{vlog.category}</span>
            </div>
            <h3>{vlog.title}</h3>
            <p className="meta">
              de {vlog.author} · {vlog.views} vizionari
            </p>
            <p className="desc">{vlog.description}</p>
            <button
              type="button"
              className="small-btn"
              onClick={() => onOpenVlog(vlog)}
            >
              Deschide vlog
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}