import { useState } from 'react';
import './SignUp.css';
import personIcon from './poze/person.png';
import phoneIcon from './poze/phone.png';
import mailIcon from './poze/Vector.png';
import lockIcon from './poze/lock.png';

function CustomInput({ text, image, type = 'text', name, value, onChange }) {
  return (
    <div class="input-wrapper">
      {image && <img src={image} alt={text} class="input-img" />}
      <input
        type={type}
        name={name}
        placeholder={text}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div class="signup-card">
      <h2 class="signup-title">Pregatit sa devii influencer IT?</h2>

      <form class="signup-form">
        <div class="inputs-wrapper">
          <CustomInput
            text="Full name"
            image={personIcon}
            type="text"
            name="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <CustomInput
            text="Telephone"
            image={phoneIcon}
            type="tel"
            name="telephone"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />

          <CustomInput
            text="E-mail"
            image={mailIcon}
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <CustomInput
            text="Password"
            image={lockIcon}
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <CustomInput
            text="Confirm Password"
            image={lockIcon}
            type="password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button type="button" class="signup-btn">
          Sign up
        </button>
      </form>
    </div>
  );
}