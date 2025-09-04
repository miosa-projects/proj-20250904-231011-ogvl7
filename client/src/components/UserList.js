import React from 'react';

const UserList = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return <p>No users found. Add your first user above!</p>;
  }

  return (
    <div className="user-list">
      {users.map(user => (
        <div key={user._id} className="user-card">
          <div className="user-info">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
          <div className="user-actions">
            <button 
              className="btn btn-edit" 
              onClick={() => onEdit(user)}
            >
              Edit
            </button>
            <button 
              className="btn btn-delete" 
              onClick={() => {
                if (window.confirm(`Delete ${user.name}?`)) {
                  onDelete(user._id);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;