import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Users from './Users';
import NewUser from './NewUser';
import { fetchUsers } from './utils';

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
        <Route path="/new-user" element={<NewUser onUserCreated={handleUserCreated} />} />
        <Route path="/" element={<Users users={users} setUsers={setUsers} />} />
      </Routes>
    </Router>
  );
};

export default App;
