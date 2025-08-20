import React from 'react';

// This is the child component. It receives props from UserList.
const UserItem = ({ user, deleteUser, editUser }) => {
  return (
    <div className="user-item">
      <div className="user-details">
        <span className="user-name">{user.name}</span>
        <span className="user-role">{user.role}</span>
      </div>
      <div className="user-actions">
        <button onClick={() => editUser(user)} className="edit-btn">
          Edit
        </button>
        <button onClick={() => deleteUser(user.id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

// This is the intermediate component. It receives props from App and "drills" them down.
const UserList = ({ users, deleteUser, editUser }) => {
  return (
    <div className="user-list">
      {users.length > 0 ? (
        users.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            deleteUser={deleteUser} // Prop being drilled
            editUser={editUser}     // Prop being drilled
          />
        ))
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
};

export default UserList;