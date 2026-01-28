import { useState } from "react";
import { useNavigate } from "react-router-dom";

import UsersMenu from "./UsersMenu";
import ReportsMenu from "./ReportsMenu";
import SettingsMenu from "./SettingsMenu";
import AnalyticsMenu from "./AnalyticsMenu";

export default function Dashboard() {
  const storedRole = localStorage.getItem("role") || "";
  const navigate = useNavigate();

  const roleAccess: Record<string, string[]> = {
    superadmin: ["users", "reports", "settings", "analytics"],
    admin: ["users", "reports"],
    user: ["users", "reports"],
  };

  const safeRole = roleAccess[storedRole] ? storedRole : "user";

  const menus = [
    { name: "Users Management", key: "users" },
    { name: "Reports", key: "reports" },
    { name: "Settings", key: "settings" },
    { name: "Analytics", key: "analytics" },
  ];

  const [activeMenu, setActiveMenu] = useState<string>(
    roleAccess[safeRole][0]
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
     
      <div
        style={{
          width: "220px",
          borderRight: "1px solid gray",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2>Dashboard</h2>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {menus
              .filter((m) => roleAccess[safeRole].includes(m.key))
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

        <button onClick={handleLogout}>Logout</button>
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
          <h2>Welcome</h2>
          <strong>Role: {safeRole.toUpperCase()}</strong>
        </div>


        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={() => setActiveMenu("users")}
            disabled={!roleAccess[safeRole].includes("users")}
            style={{ marginRight: "10px" }}
          >
            Users
          </button>

          <button
            onClick={() => setActiveMenu("reports")}
            disabled={!roleAccess[safeRole].includes("reports")}
            style={{ marginRight: "10px" }}
          >
            Reports
          </button>

          <button
            onClick={() => setActiveMenu("settings")}
            disabled={!roleAccess[safeRole].includes("settings")}
            style={{ marginRight: "10px" }}
          >
            Settings
          </button>

          <button
            onClick={() => setActiveMenu("analytics")}
            disabled={!roleAccess[safeRole].includes("analytics")}
          >
            Analytics
          </button>
        </div>

  
        {activeMenu === "users" && <UsersMenu role={safeRole} />}
        {activeMenu === "reports" && <ReportsMenu role={safeRole} />}
        {activeMenu === "settings" && safeRole === "superadmin" && (
          <SettingsMenu />
        )}
        {activeMenu === "analytics" && <AnalyticsMenu role={safeRole} />}
      </div>
    </div>
  );
}
