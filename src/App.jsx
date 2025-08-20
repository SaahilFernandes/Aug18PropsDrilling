import React, { useState } from 'react';
import UserList from './components/UserList';
import AddUserForm from './components/AddUserForm';
import EditUserForm from './components/EditUserForm';
import './App.css';

const App = () => {
  // Sample initial data
  const initialUsers = [
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob', role: 'Editor' },
    { id: 3, name: 'Charlie', role: 'Viewer' },
  ];

  // State for the list of users
  const [users, setUsers] = useState(initialUsers);

  // State to manage editing mode
  const [editing, setEditing] = useState(false);
  const initialUserToEdit = { id: null, name: '', role: '' };
  const [currentUser, setCurrentUser] = useState(initialUserToEdit);

  // CRUD Functions
  // 1. Add a new user
  const addUser = (user) => {
    user.id = users.length + 1;
    setUsers([...users, user]);
  };

  // 2. Delete a user
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // 3. Set up the user to be edited
  const editUser = (user) => {
    setEditing(true);
    setCurrentUser({ id: user.id, name: user.name, role: user.role });
  };

  // 4. Update the user's data
  const updateUser = (id, updatedUser) => {
    setEditing(false);
    setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
  };

  return (
    <div className="app-container">
      <h1>User Management</h1>
      <div className="content-wrapper">
        <div className="form-section">
          {editing ? (
            <div>
              <h2>Edit User</h2>
              <EditUserForm
                currentUser={currentUser}
                updateUser={updateUser}
                setEditing={setEditing}
              />
            </div>
          ) : (
            <div>
              <h2>Add User</h2>
              <AddUserForm addUser={addUser} />
            </div>
          )}
        </div>
        <div className="list-section">
          <h2>Display User List</h2>
          <UserList users={users} deleteUser={deleteUser} editUser={editUser} />
        </div>
      </div>
    </div>
  );
};

export default App;