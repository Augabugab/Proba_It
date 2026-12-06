import { useState } from 'react';
import personImg from '../assets/poze/person.png';
import phoneImg from '../assets/poze/phone.png';
import vectorImg from '../assets/poze/Vector.png';
import lockImg from '../assets/poze/lock.png';

export default function SignUp({ onRegister, onSwitchToLogin, authMessage }) {
  const [fullName, setFullName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onRegister({
      fullName,
      telephone,
      email,
      password,
      confirmPassword,
    });
  }

  return (
    <div className="auth-stage">
      <div className="blue-card">
        <h2>Pregatit sa devii influencer IT?</h2>
        <form className="stack-form" onSubmit={handleSubmit}>
          <div className="field-row">
            <img src={personImg} alt="" className="field-icon" />
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="field-row">
            <img src={phoneImg} alt="" className="field-icon" />
            <input
              type="tel"
              placeholder="Telephone"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
            />
          </div>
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
          <div className="field-row">
            <img src={lockImg} alt="" className="field-icon" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          {authMessage && <p className="msg-text">{authMessage}</p>}
          <button type="submit" className="dark-btn">
            Sign up
          </button>
        </form>
        <button
          type="button"
          className="ghost-btn"
          onClick={onSwitchToLogin}
        >
          Ai deja cont? Mergi la Login
        </button>
      </div>
    </div>
  );
}