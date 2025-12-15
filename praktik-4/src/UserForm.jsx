import React, { useState } from "react";
import "./UserForm.css";

const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [users, setUsers] = useState([]);

  // form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !age) {
      alert("Semua field harus diisi!");
      return;
    }

    // Tambah user baru
    const newUser = {
      id: Date.now(),
      name,
      email,
      age,
      isSubscribed,
      registeredAt: new Date().toLocaleDateString()
    };

    setUsers((prevUsers) => [...prevUsers, newUser]);
    setName("");
    setEmail("");
    setAge("");
    setIsSubscribed(false);
  };

  // Delete user
  const deleteUser = (userId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
  };

  return (
    <div className="form-container">
      <h2>Form Registrasi User</h2>

      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label>Nama</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
          />
        </div>

        <div className="form-group">
          <label>Usia</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Masukkan usia"
          />
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            checked={isSubscribed}
            onChange={(e) => setIsSubscribed(e.target.checked)}
          />
          <label>Subscribe ke newsletter</label>
        </div>

        <button type="submit" className="submit-btn">
          Daftar
        </button>
      </form>

      <div className="users-list">
        <h3>Registered Users ({users.length})</h3>
        {users.length === 0 ? (
          <p className="no-users">Belum ada user yang terdaftar</p>
        ) : (
          <div className="users-grid">
            {users.map((user) => (
              <div key={user.id} className="user-card">
                <button
                  className="delete-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  ×
                </button>
                <h4>{user.name}</h4>
                <p>Email: {user.email}</p>
                <p>Usia: {user.age} tahun</p>
                <p>Subscribed: {user.isSubscribed ? "Y" : "N"}</p>
                <small>Registered: {user.registeredAt}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserForm;
