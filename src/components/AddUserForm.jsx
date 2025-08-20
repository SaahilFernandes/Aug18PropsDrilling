import React, { useState } from 'react';

const AddUserForm = ({ addUser }) => {
  const initialFormState = { id: null, name: '', role: '' };
  const [user, setUser] = useState(initialFormState);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!user.name || !user.role) return; // Basic validation
    addUser(user);
  
    setUser(initialFormState); // Reset form
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <label>Name</label>
      <input
        type="text"
        name="name"
        value={user.name}
        onChange={handleInputChange}
      />
      <label>Role</label>
      <input
        type="text"
        name="role"
        value={user.role}
        onChange={handleInputChange}
      />
      <button type="submit">Add new user</button>
    </form>
  );
};

export default AddUserForm;