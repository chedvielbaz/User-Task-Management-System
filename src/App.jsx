import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UsersPage from './pages/UsersPage';
import NewUserPage from './pages/NewUserPage';
import UserDetailPage from './pages/UserDetailPage';
import { fetchUsers } from './services/api';

const App = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const usersData = await fetchUsers();
        setUsers(usersData);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    loadUsers();
  }, []);

  const handleUserCreated = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/new-user" element={<NewUserPage onUserCreated={handleUserCreated} />} />
        <Route
          path="/users/:userId"
          element={<UserDetailPage setUsers={setUsers} />}
        />
        <Route path="/" element={<UsersPage users={users} setUsers={setUsers} />} />
      </Routes>
    </Router>
  );
};

export default App;
