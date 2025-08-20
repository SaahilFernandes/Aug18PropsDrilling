import React, { useState, useEffect } from 'react';

const EditUserForm = ({ currentUser, updateUser, setEditing }) => {
  const [user, setUser] = useState(currentUser);

  // Update form state when the user to be edited changes
  useEffect(() => {
    setUser(currentUser);
  }, [currentUser]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!user.name || !user.role) return;
    updateUser(user.id, user);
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
      <div className="form-actions">
        <button type="submit">Update user</button>
        <button onClick={() => setEditing(false)} className="cancel-btn">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditUserForm;