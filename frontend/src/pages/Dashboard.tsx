import { useState, useEffect } from "react";
import axios from "../api/axios";

interface User {
  id: number;
  email: string;
  role: string;
}

export default function Dashboard() {
  const rawRole = localStorage.getItem("role");
  const role = rawRole ? rawRole.trim().toLowerCase() : "";

  const menus = [
    { name: "Users Management", key: "users" },
    { name: "Reports", key: "reports" },
    { name: "Settings", key: "settings" },
    { name: "Analytics", key: "analytics" },
  ];

 const roleAccess: Record<string, string[]> = {
  superadmin: ["users", "reports", "settings", "analytics"],
  admin: ["users", "reports"],      
  user: ["reports"],               
};


  if (!role || !roleAccess[role]) {
    return <h2>Unauthorized</h2>;
  }

  const [activeMenu, setActiveMenu] = useState<string>(
    roleAccess[role][0]
  );

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div
        style={{
          width: "220px",
          borderRight: "1px solid gray",
          padding: "20px",
        }}
      >
        <h2>Dashboard</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {menus
            .filter((m) => roleAccess[role].includes(m.key))
            .map((menu) => (
              <li
                key={menu.key}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  backgroundColor:
                    activeMenu === menu.key ? "#ddd" : "transparent",
                }}
                onClick={() => setActiveMenu(menu.key)}
              >
                {menu.name}
              </li>
            ))}
        </ul>
      </div>

      <div style={{ flex: 1, padding: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
            borderBottom: "1px solid #ccc",
            paddingBottom: "10px",
          }}
        >
          <h2>Welcome to Dashboard</h2>
          <strong>Role: {role.toUpperCase()}</strong>
        </div>

        {activeMenu === "users" && <UsersMenu role={role} />}
        {activeMenu === "reports" && <ReportsMenu role={role} />}
        {activeMenu === "settings" && role === "superadmin" && <SettingsMenu />}
        {activeMenu === "analytics" && <AnalyticsMenu role={role} />}
      </div>
    </div>
  );
}

function UsersMenu({ role }: { role: string }) {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newRole, setNewRole] = useState("user");

  const token = localStorage.getItem("token");
  const canEdit = role !== "user";

  const fetchUsers = async () => {
    const res = await axios.get("/api/auth/all-users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async () => {
    await axios.post(
      "/api/auth/create-user",
      { email, password, role: newRole },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEmail("");
    setPassword("");
    fetchUsers();
  };

  return (
    <div>
      <h2>Users Management</h2>

      {canEdit && (
        <>
          <h3>Create User</h3>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
          <button onClick={handleCreateUser}>Create</button>
        </>
      )}

      <table border={1} cellPadding={5} style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReportsMenu({ role }: { role: string }) {
  const canEdit = role !== "user";

  return (
    <div>
      <h2>Reports</h2>
      <button disabled={!canEdit}>Add Report</button>
    </div>
  );
}

function SettingsMenu() {
  return (
    <div>
      <h2>Settings</h2>
      <button>Edit Settings</button>
    </div>
  );
}

function AnalyticsMenu({ role }: { role: string }) {
  const canEdit = role === "superadmin";

  return (
    <div>
      <h2>Analytics</h2>
      <button disabled={!canEdit}>Edit Analytics</button>
    </div>
  );
}
