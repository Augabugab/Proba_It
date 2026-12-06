import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SignUp from './components/SignUp';
import Login from './components/Login';
import VlogList from './components/VlogList';
import AddVlog from './components/AddVlog';
import Profile from './components/Profile';
import SingleVlog from './components/SingleVlog';

const initialVlogs = [
  {
    id: 1,
    title: 'Vlog IT de la workshop',
    category: 'Workshop',
    author: 'VLOGGERUL2026',
    description: 'Cum am construit o aplicatie in React si am testat rutele.',
    views: 120,
    likes: 34,
  },
  {
    id: 2,
    title: 'Primul meu setup de vlog',
    category: 'Setup',
    author: 'AlexDev',
    description: 'Microfon, lumina si trepied pentru clipuri scurte pe tema IT.',
    views: 85,
    likes: 19,
  },
  {
    id: 3,
    title: 'Cum inveti Git fara stres',
    category: 'Tutorial',
    author: 'VLOGGERUL2026',
    description: 'Commit, push si revert explicate pe scurt inainte de proba.',
    views: 210,
    likes: 52,
  },
];

export default function App() {
  const [page, setPage] = useState('signup');
  const [users, setUsers] = useState([
    {
      fullName: 'VLOGGERUL2026',
      email: 'vlog@it.ro',
      password: '123',
      telephone: '0700000000',
    },
  ]);
  const [currentUser, setCurrentUser] = useState(users[0]);
  const [authMessage, setAuthMessage] = useState('');

  const [vlogs, setVlogs] = useState(initialVlogs);
  const [selectedVlogId, setSelectedVlogId] = useState(initialVlogs[0].id);

  function handleRegister({
    fullName,
    telephone,
    email,
    password,
    confirmPassword,
  }) {
    if (!fullName || !email || !password) {
      setAuthMessage('Completeaza numele, emailul si parola.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthMessage('Parolele nu coincid.');
      return;
    }

    const newUser = { fullName, telephone, email, password };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setAuthMessage('');
    setPage('profile');
  }

  function handleLogin({ email, password }) {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      setAuthMessage('Email sau parola gresita.');
      return;
    }

    setCurrentUser(foundUser);
    setAuthMessage('');
    setPage('profile');
  }

  function handleAddVlog({ title, category, description }) {
    const newVlog = {
      id: Date.now(),
      title,
      category,
      author: currentUser ? currentUser.fullName : 'VLOGGERUL2026',
      description: description || 'Vlog nou adaugat in platforma.',
      views: 1,
      likes: 0,
    };

    setVlogs([newVlog, ...vlogs]);
    setPage('vlogs');
  }

  function handleDeleteVlog(id) {
    setVlogs(vlogs.filter((item) => item.id !== id));
  }

  function handleOpenVlog(vlog) {
    setVlogs(
      vlogs.map((item) =>
        item.id === vlog.id ? { ...item, views: item.views + 1 } : item
      )
    );
    setSelectedVlogId(vlog.id);
    setPage('single-vlog');
  }

  function handleLikeVlog(id) {
    setVlogs(
      vlogs.map((item) =>
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
  }

  const activeVlog =
    vlogs.find((item) => item.id === selectedVlogId) || vlogs[0];

  return (
    <div className="app-shell">
      <Header
        onNavigate={setPage}
        onResetAuth={() => setAuthMessage('')}
      />

      <main className="main-area">
        {page === 'signup' && (
          <SignUp
            onRegister={handleRegister}
            onSwitchToLogin={() => {
              setAuthMessage('');
              setPage('login');
            }}
            authMessage={authMessage}
          />
        )}

        {page === 'login' && (
          <Login
            onLogin={handleLogin}
            onSwitchToSignUp={() => {
              setAuthMessage('');
              setPage('signup');
            }}
            authMessage={authMessage}
          />
        )}

        {page === 'vlogs' && (
          <VlogList vlogs={vlogs} onOpenVlog={handleOpenVlog} />
        )}

        {page === 'add-vlog' && <AddVlog onAddVlog={handleAddVlog} />}

        {page === 'profile' && (
          <Profile
            currentUser={currentUser}
            vlogs={vlogs}
            onNavigate={setPage}
            onLogout={() => {
              setCurrentUser(null);
              setPage('login');
            }}
            onOpenVlog={handleOpenVlog}
            onDeleteVlog={handleDeleteVlog}
          />
        )}

        {page === 'single-vlog' && (
          <SingleVlog
            vlog={activeVlog}
            onBack={() => setPage('vlogs')}
            onLike={handleLikeVlog}
          />
        )}
      </main>
    </div>
  );
}