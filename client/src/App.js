import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import { userService } from './services/api';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAllUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Create or update user
  const handleSaveUser = async (userData) => {
    try {
      if (selectedUser) {
        // Update existing user
        const updatedUser = await userService.updateUser(selectedUser._id, userData);
        setUsers(users.map(u => u._id === updatedUser._id ? updatedUser : u));
      } else {
        // Create new user
        const newUser = await userService.createUser(userData);
        setUsers([...users, newUser]);
      }
      setSelectedUser(null);
    } catch (err) {
      setError('Failed to save user');
      console.error('Error saving user:', err);
    }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    try {
      await userService.deleteUser(id);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      setError('Failed to delete user');
      console.error('Error deleting user:', err);
    }
  };

  // Edit user
  const handleEditUser = (user) => {
    setSelectedUser(user);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setSelectedUser(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Management System</h1>
      </header>
      
      <main className="App-main">
        {error && <div className="error-message">{error}</div>}
        
        <div className="content-wrapper">
          <div className="form-section">
            <h2>{selectedUser ? 'Edit User' : 'Add New User'}</h2>
            <UserForm
              user={selectedUser}
              onSave={handleSaveUser}
              onCancel={handleCancelEdit}
            />
          </div>
          
          <div className="list-section">
            <h2>User List</h2>
            {loading ? (
              <div className="loading">Loading users...</div>
            ) : (
              <UserList
                users={users}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;