import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE } from './utils';
import './User.css';

const User = ({ user, onUserDeleted, onUserUpdated }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [posts, setPosts] = useState([]);
  const [todos, setTodos] = useState([]);
  const [isAddingPost, setIsAddingPost] = useState(false);
  const [isAddingTodo, setIsAddingTodo] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [showAdditionalData, setShowAdditionalData] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
  }, [user.id, user.name, user.email]);

  useEffect(() => {
    if (!isHighlighted) return;

    let cancelled = false;

    const loadPostsAndTodos = async () => {
      try {
        const [postsRes, todosRes] = await Promise.all([
          axios.get(`${API_BASE}/posts?userId=${user.id}`),
          axios.get(`${API_BASE}/todos?userId=${user.id}`),
        ]);
        if (!cancelled) {
          setPosts(postsRes.data);
          setTodos(todosRes.data);
        }
      } catch (error) {
        console.error('Error fetching posts/todos:', error);
      }
    };

    loadPostsAndTodos();

    return () => {
      cancelled = true;
    };
  }, [isHighlighted, user.id]);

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

  const handleIdClick = () => {
    setIsHighlighted(!isHighlighted);
  };

  const markCompleted = async (todoId) => {
    try {
      await axios.put(`${API_BASE}/todos/${todoId}`, {
        completed: true,
      });
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === todoId ? { ...todo, completed: true } : todo,
        ),
      );
    } catch (error) {
      console.error('Error marking todo as completed:', error);
    }
  };

  const handleAddPostClick = () => {
    setIsAddingPost(true);
  };

  const handleCancelPostClick = () => {
    setIsAddingPost(false);
    setNewPostTitle('');
    setNewPostBody('');
  };

  const handleAddNewPost = async () => {
    if (newPostTitle && newPostBody) {
      try {
        const response = await axios.post(`${API_BASE}/posts`, {
          title: newPostTitle,
          body: newPostBody,
          userId: user.id,
        });
        setPosts((prev) => [...prev, response.data]);
        setNewPostTitle('');
        setNewPostBody('');
        setIsAddingPost(false);
      } catch (error) {
        console.error('Error adding new post:', error);
      }
    }
  };

  const handleAddTodoClick = () => {
    setIsAddingTodo(true);
  };

  const handleCancelTodoClick = () => {
    setIsAddingTodo(false);
    setNewTodoTitle('');
  };

  const handleAddNewTodo = async () => {
    if (newTodoTitle) {
      try {
        const response = await axios.post(`${API_BASE}/todos`, {
          title: newTodoTitle,
          userId: user.id,
          completed: false,
        });
        setTodos((prevTodos) => [...prevTodos, response.data]);
        setNewTodoTitle('');
        setIsAddingTodo(false);
      } catch (error) {
        console.error('Error adding new todo:', error);
      }
    }
  };

  const detailsSectionId = `user-${user.id}-posts-todos`;
  const idToggleId = `user-${user.id}-id-toggle`;
  const otherPanelId = `user-${user.id}-other-data`;

  return (
    <li
      className={
        isHighlighted ? 'user-card user-card--expanded' : 'user-card'
      }
    >
      <button
        type="button"
        className="user-card__id-trigger"
        id={idToggleId}
        onClick={handleIdClick}
        aria-expanded={isHighlighted}
        aria-controls={detailsSectionId}
        aria-label={
          isHighlighted
            ? `Hide posts and todos for user ${user.id}`
            : `Show posts and todos for user ${user.id}`
        }
      >
        ID {user.id}
        <span className="badge badge--muted">{isHighlighted ? '−' : '+'}</span>
      </button>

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

      {isHighlighted && (
        <div
          id={detailsSectionId}
          className="user-card__detail"
          role="region"
          aria-labelledby={idToggleId}
        >
          <section>
            <h3 className="user-section-title">Todos</h3>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleAddTodoClick}>
              Add todo
            </button>
            {isAddingTodo ? (
              <div className="user-form-row">
                <input
                  className="field-input"
                  type="text"
                  value={newTodoTitle}
                  onChange={(e) => setNewTodoTitle(e.target.value)}
                  placeholder="Title"
                  aria-label="New todo title"
                />
                <button type="button" className="btn btn-primary btn-sm" onClick={handleAddNewTodo}>
                  Add
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancelTodoClick}>
                  Cancel
                </button>
              </div>
            ) : (
              <div className="user-mini-grid">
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
            )}
          </section>

          <section>
            <h3 className="user-section-title">Posts</h3>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleAddPostClick}>
              Add post
            </button>
            {isAddingPost ? (
              <div className="user-post-form">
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
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleAddNewPost}>
                    Publish
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancelPostClick}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="user-mini-grid">
                {posts.map((post) => (
                  <div key={post.id} className="user-mini-card">
                    <h4>{post.title}</h4>
                    <p>{post.body}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </li>
  );
};

export default User;
