import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE } from '../../services/api';
import './UserCard.css';

const UserCard = ({ user, onUserDeleted, onUserUpdated }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [showAdditionalData, setShowAdditionalData] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
  }, [user.id, user.name, user.email]);

  const handleEditClick = async () => {
    if (isEditing) {
      try {
        const response = await axios.put(`${API_BASE}/users/${user.id}`, {
          name,
          email,
        });
        onUserUpdated(response.data);
      } catch (error) {
        console.error('Error updating user:', error);
      }
    }
    setIsEditing(!isEditing);
  };

  const handleDeleteClick = async () => {
    try {
      await axios.delete(`${API_BASE}/users/${user.id}`);
      onUserDeleted(user.id);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const otherPanelId = `user-${user.id}-other-data`;

  return (
    <li className="user-card">
      <Link
        className="user-card__id-trigger"
        to={`/users/${user.id}`}
        aria-label={`Open profile for ${user.name}, ID ${user.id}`}
      >
        ID {user.id}
        <span className="badge badge--muted" aria-hidden>
          →
        </span>
      </Link>

      {isEditing ? (
        <div className="quick-add-fields">
          <input
            className="user-card__field"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Name"
          />
          <input
            className="user-card__field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email"
          />
        </div>
      ) : (
        <>
          <p className="user-card__meta">
            <strong>Name</strong> — {user.name}
          </p>
          <p className="user-card__meta">
            <strong>Email</strong> — {user.email}
          </p>
          <div
            className="user-other"
            onMouseEnter={() => setShowAdditionalData(true)}
            onMouseLeave={() => setShowAdditionalData(false)}
          >
            <button
              type="button"
              className="user-other__toggle"
              aria-expanded={showAdditionalData}
              aria-controls={otherPanelId}
              onClick={() => setShowAdditionalData((open) => !open)}
            >
              Other data
            </button>
            {showAdditionalData && (
              <div
                id={otherPanelId}
                className="user-other__panel"
                role="region"
                aria-label="Address"
              >
                <p>
                  <strong>Street</strong> — {user.address?.street ?? '—'}
                </p>
                <p>
                  <strong>City</strong> — {user.address?.city ?? '—'}
                </p>
                <p>
                  <strong>Zip</strong> — {user.address?.zipcode ?? '—'}
                </p>
              </div>
            )}
          </div>
        </>
      )}

      <div className="user-card__actions">
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleEditClick}>
          {isEditing ? 'Save' : 'Edit'}
        </button>
        <button type="button" className="btn btn-danger btn-sm" onClick={handleDeleteClick}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default UserCard;
