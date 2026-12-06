import logoImg from '../assets/poze/logo.png';
import vlogImg from '../assets/poze/Vlog.png';

export default function Header({ onNavigate, onResetAuth }) {
  return (
    <header className="top-header">
      <button
        type="button"
        className="brand-btn"
        onClick={() => onNavigate('vlogs')}
      >
        <img src={vlogImg} alt="Vlog" className="brand-vlog-img" />
        <img src={logoImg} alt="IT" className="brand-logo-img" />
      </button>

      <div className="header-actions">
        <button
          type="button"
          className="header-link"
          onClick={() => onNavigate('vlogs')}
        >
          Search
        </button>

        <button
          type="button"
          className="header-link"
          onClick={() => onNavigate('profile')}
        >
          Profile
        </button>

        <button
          type="button"
          className="header-link"
          onClick={() => {
            onResetAuth();
            onNavigate('signup');
          }}
        >
          Register
        </button>
      </div>
    </header>
  );
}