import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUser } from '../services/api';
import './UsersPage.css';

const NewUserPage = ({ onUserCreated }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleCreateUser = async () => {
    try {
      const created = await createUser({ name, email });
      onUserCreated(created);
      navigate('/');
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div className="users-page">
      <div className="page-shell">
        <header className="page-header">
          <p className="page-eyebrow">New entry</p>
          <h1 className="page-title">Create user</h1>
          <p className="page-subtitle">
            The new person is added to your list right away (demo API — refresh may reset the list).
          </p>
        </header>

        <nav className="users-toolbar" aria-label="Navigation">
          <Link className="users-toolbar-link" to="/">
            ← Back to directory
          </Link>
        </nav>
      </div>

      <div className="form-card">
        <label className="field">
          <span className="visually-hidden">Name</span>
          <input
            className="field-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />
        </label>
        <label className="field">
          <span className="visually-hidden">Email</span>
          <input
            className="field-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        </label>
        <div className="form-actions">
          <button type="button" className="btn btn-primary" onClick={handleCreateUser}>
            Create user
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewUserPage;
