import { useState } from "react";
import axios from "../api/axios";

export default function SuperAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const token = localStorage.getItem("token");

  const handleCreate = async () => {
    try {
      const res = await axios.post(
        "/auth/create-user",
        { email, password, role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message);
      setEmail("");
      setPassword("");
    } catch (err: any) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <h1>SuperAdmin Dashboard</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>
      <button onClick={handleCreate}>Create User</button>
    </div>
  );
}
