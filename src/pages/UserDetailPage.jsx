import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { API_BASE, fetchUserById } from '../services/api';
import './UsersPage.css';
import '../components/UserCard/UserCard.css';
import './UserDetailPage.css';

const UserDetailPage = ({ setUsers }) => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const id = Number(userId);

  const [user, setUser] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [posts, setPosts] = useState([]);
  const [todos, setTodos] = useState([]);
  const [isAddingPost, setIsAddingPost] = useState(false);
  const [isAddingTodo, setIsAddingTodo] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [newTodoTitle, setNewTodoTitle] = useState('');

  useEffect(() => {
    if (!Number.isFinite(id)) {
      setLoadError('invalid');
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoadError(null);
      setUser(null);
      try {
        const [userData, postsRes, todosRes] = await Promise.all([
          fetchUserById(id),
          axios.get(`${API_BASE}/posts?userId=${id}`),
          axios.get(`${API_BASE}/todos?userId=${id}`),
        ]);
        if (!cancelled) {
          setUser(userData);
          setPosts(postsRes.data);
          setTodos(todosRes.data);
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError('notfound');
          console.error('Error loading user:', e);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const markCompleted = async (todoId) => {
    try {
      await axios.put(`${API_BASE}/todos/${todoId}`, { completed: true });
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === todoId ? { ...todo, completed: true } : todo,
        ),
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddTodo = async () => {
    if (!newTodoTitle) return;
    try {
      const { data } = await axios.post(`${API_BASE}/todos`, {
        title: newTodoTitle,
        userId: id,
        completed: false,
      });
      setTodos((prev) => [...prev, data]);
      setNewTodoTitle('');
      setIsAddingTodo(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddPost = async () => {
    if (!newPostTitle || !newPostBody) return;
    try {
      const { data } = await axios.post(`${API_BASE}/posts`, {
        title: newPostTitle,
        body: newPostBody,
        userId: id,
      });
      setPosts((prev) => [...prev, data]);
      setNewPostTitle('');
      setNewPostBody('');
      setIsAddingPost(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteUser = async () => {
    try {
      await axios.delete(`${API_BASE}/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      navigate('/');
    } catch (e) {
      console.error(e);
    }
  };

  if (loadError === 'invalid') {
    return (
      <div className="users-page user-detail">
        <p className="user-detail__error">Invalid user id.</p>
        <Link className="users-toolbar-link" to="/">← Back to directory</Link>
      </div>
    );
  }

  if (loadError === 'notfound') {
    return (
      <div className="users-page user-detail">
        <p className="user-detail__error">User not found.</p>
        <Link className="users-toolbar-link" to="/">← Back to directory</Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="users-page user-detail">
        <p className="user-detail__loading">Loading…</p>
      </div>
    );
  }

  return (
    <div className="users-page user-detail">
      <div className="page-shell user-detail__top">
        <header className="page-header user-detail__header">
          <p className="page-eyebrow">Profile</p>
          <h1 className="page-title user-detail__name">{user.name}</h1>
          <p className="page-subtitle user-detail__subtitle">
            ID {user.id} · {user.email}
            {user.phone ? ` · ${user.phone}` : ''}
          </p>
        </header>
        <nav className="users-toolbar user-detail__toolbar" aria-label="Profile actions">
          <Link className="users-toolbar-link" to="/">
            ← Directory
          </Link>
          <button type="button" className="btn btn-danger btn-sm" onClick={handleDeleteUser}>
            Delete user
          </button>
        </nav>
      </div>

      <section className="user-detail__card" aria-label="Address">
        <h2 className="user-detail__card-title">Address</h2>
        <p className="user-card__meta">
          <strong>Street</strong> — {user.address?.street ?? '—'}
        </p>
        <p className="user-card__meta">
          <strong>City</strong> — {user.address?.city ?? '—'}
        </p>
        <p className="user-card__meta">
          <strong>Zip</strong> — {user.address?.zipcode ?? '—'}
        </p>
      </section>

      <div className="user-detail__columns">
        <section className="user-detail__panel" aria-labelledby="todos-heading">
          <h2 id="todos-heading" className="user-detail__panel-title">
            Todos
          </h2>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setIsAddingTodo(true)}>
            Add todo
          </button>
          {isAddingTodo && (
            <div className="user-form-row user-detail__form">
              <input
                className="field-input"
                type="text"
                value={newTodoTitle}
                onChange={(e) => setNewTodoTitle(e.target.value)}
                placeholder="Title"
                aria-label="New todo title"
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={handleAddTodo}>
                Add
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => { setIsAddingTodo(false); setNewTodoTitle(''); }}
              >
                Cancel
              </button>
            </div>
          )}
          <div className="user-mini-grid user-detail__mini-grid">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={
                  todo.completed
                    ? 'user-mini-card user-mini-card--done'
                    : 'user-mini-card'
                }
              >
                <h4>{todo.title}</h4>
                <p>
                  {todo.completed ? (
                    <span className="badge">Done</span>
                  ) : (
                    <span className="badge badge--muted">Open</span>
                  )}
                </p>
                {!todo.completed && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm user-mini-card__action"
                    onClick={() => markCompleted(todo.id)}
                  >
                    Complete
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="user-detail__panel" aria-labelledby="posts-heading">
          <h2 id="posts-heading" className="user-detail__panel-title">
            Posts
          </h2>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setIsAddingPost(true)}>
            Add post
          </button>
          {isAddingPost && (
            <div className="user-post-form user-detail__form">
              <input
                className="field-input"
                type="text"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="Title"
                aria-label="New post title"
              />
              <textarea
                className="field-textarea"
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                placeholder="Body"
                aria-label="New post body"
              />
              <div className="quick-add-actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={handleAddPost}>
                  Publish
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setIsAddingPost(false);
                    setNewPostTitle('');
                    setNewPostBody('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          <div className="user-mini-grid user-detail__mini-grid">
            {posts.map((post) => (
              <article key={post.id} className="user-mini-card user-detail__post">
                <h4>{post.title}</h4>
                <p>{post.body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default UserDetailPage;
