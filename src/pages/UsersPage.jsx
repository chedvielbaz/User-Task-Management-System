import { useState } from 'react';
import { Link } from 'react-router-dom';
import UserCard from '../components/UserCard/UserCard';
import { createUser } from '../services/api';
import './UsersPage.css';

const UsersPage = ({ users, setUsers }) => {
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');

  const handleUserDeleted = (userId) => {
    setUsers((prev) => prev.filter((user) => user.id !== userId));
  };

  const handleUserUpdated = (updatedUser) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );
  };

  const handleAddUserClick = () => {
    setIsAddingUser(true);
  };

  const handleAddNewUser = async () => {
    if (!newUserName || !newUserEmail) return;
    try {
      const created = await createUser({
        name: newUserName,
        email: newUserEmail,
      });
      setUsers((prev) => [...prev, created]);
      setNewUserName('');
      setNewUserEmail('');
      setIsAddingUser(false);
    } catch (error) {
      console.error('Error adding new user:', error);
    }
  };

  const handleCancelAddUser = () => {
    setIsAddingUser(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="users-page">
      <div className="page-shell">
        <header className="page-header">
          <p className="page-eyebrow">Directory</p>
          <h1 className="page-title">Your people</h1>
          <p className="page-subtitle">
            Click an ID to open a full profile with todos and posts. Add people with Quick add or
            the full form.
          </p>
        </header>

        <nav className="users-toolbar" aria-label="User actions">
          <button type="button" className="btn btn-primary" onClick={handleAddUserClick}>
            Quick add
          </button>
          <Link className="users-toolbar-link" to="/new-user">
            Full form →
          </Link>
        </nav>
      </div>

      {isAddingUser && (
        <div className="quick-add-panel">
          <h3>New member</h3>
          <div className="quick-add-fields">
            <label className="field">
              <span className="visually-hidden">Name</span>
              <input
                className="field-input"
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Name"
              />
            </label>
            <label className="field">
              <span className="visually-hidden">Email</span>
              <input
                className="field-input"
                type="email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                placeholder="Email"
              />
            </label>
          </div>
          <div className="quick-add-actions">
            <button type="button" className="btn btn-primary" onClick={handleAddNewUser}>
              Save
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCancelAddUser}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <ul className="users-list">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onUserDeleted={handleUserDeleted}
            onUserUpdated={handleUserUpdated}
          />
        ))}
      </ul>
    </div>
  );
};

export default UsersPage;
