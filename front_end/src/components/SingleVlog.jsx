export default function SingleVlog({ vlog, onBack, onLike }) {
  if (!vlog) {
    return null;
  }

  return (
    <div className="blue-card wide-card">
      <button type="button" className="ghost-btn" onClick={onBack}>
        Inapoi la vloguri
      </button>
      <div className="player-box">{vlog.title}</div>
      <h2>{vlog.title}</h2>
      <p className="meta">
        Autor: {vlog.author} · Categorie: {vlog.category} · {vlog.views}{' '}
        vizionari
      </p>
      <p className="desc">{vlog.description}</p>
      <button
        type="button"
        className="dark-btn"
        onClick={() => onLike(vlog.id)}
      >
        Like ({vlog.likes})
      </button>
    </div>
  );
}