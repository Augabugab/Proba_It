import { useState } from 'react';
import vectorImg from '../assets/poze/Vector.png';
import lockImg from '../assets/poze/lock.png';

export default function Login({ onLogin, onSwitchToSignUp, authMessage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onLogin({ email, password });
  }

  return (
    <div className="auth-stage">
      <div className="blue-card">
        <h2>Intra in cont</h2>
        <form className="stack-form" onSubmit={handleSubmit}>
          <div className="field-row">
            <img src={vectorImg} alt="" className="field-icon" />
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field-row">
            <img src={lockImg} alt="" className="field-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {authMessage && <p className="msg-text">{authMessage}</p>}
          <button type="submit" className="dark-btn">
            Login
          </button>
        </form>
        <button
          type="button"
          className="ghost-btn"
          onClick={onSwitchToSignUp}
        >
          Nu ai cont? Fa-ti unul acum
        </button>
      </div>
    </div>
  );
}