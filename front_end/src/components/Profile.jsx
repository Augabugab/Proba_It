import { useState } from 'react';

export default function Profile({
  currentUser,
  vlogs,
  onNavigate,
  onLogout,
  onOpenVlog,
  onDeleteVlog,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);

  const myVlogs = currentUser
    ? vlogs.filter((item) => item.author === currentUser.fullName)
    : [];

  return (
    <div className="page-box">
      <div className="profile-banner">
        <div>
          <h2>{currentUser ? currentUser.fullName : 'Vizitator'}</h2>
          <p>{currentUser ? currentUser.email : 'Niciun cont activ'}</p>
        </div>
        <div className="profile-btns">
          <button
            type="button"
            className="dark-btn"
            onClick={() => onNavigate('add-vlog')}
          >
            + Adauga vlog
          </button>
          {currentUser && (
            <button type="button" className="ghost-btn" onClick={onLogout}>
              Logout
            </button>
          )}
        </div>
      </div>

      <h3>Vlogurile mele</h3>
      <div className="vlog-grid">
        {myVlogs.map((vlog) => (
          <div key={vlog.id} className="vlog-card">
            <div className="card-top">
              <span className="tag">{vlog.category}</span>
              <div className="menu-wrap">
                <button
                  type="button"
                  className="dots-btn"
                  onClick={() =>
                    setOpenMenuId(openMenuId === vlog.id ? null : vlog.id)
                  }
                >
                  ...
                </button>

                {openMenuId === vlog.id && (
                  <div className="popup-menu">
                    <button type="button" onClick={() => onOpenVlog(vlog)}>
                      Deschide
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => {
                        onDeleteVlog(vlog.id);
                        setOpenMenuId(null);
                      }}
                    >
                      Sterge
                    </button>
                  </div>
                )}
              </div>
            </div>

            <h4>{vlog.title}</h4>
            <p className="desc">{vlog.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}