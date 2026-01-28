import { useState } from "react";

interface Report {
  id: number;
  title: string;
  content: string;
}

interface ReportsMenuProps {
  role: string; 
}

export default function ReportsMenu({ role }: ReportsMenuProps) {
  const [reports, setReports] = useState<Report[]>([
    { id: 1, title: "Report 1", content: "Report Content 1" },
    { id: 2, title: "Report 2", content: "Report Content 2" },
  ]);

  const canEdit = role !== "user";

  const handleAdd = () => {
    alert("Add Report functionality here");
  };

  const handleEdit = (report: Report) => {
    alert(`Edit ${report.title}`);
  };

  const handleDelete = (report: Report) => {
    alert(`Delete ${report.title}`);
  };

  return (
    <div>
      
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <h2>Reports</h2>
      </div>

      <button onClick={handleAdd} disabled={!canEdit}>
        Add Report
      </button>

      {!canEdit && (
        <p style={{ color: "gray" }}>
          You have view-only access
        </p>
      )}

      <ul>
        {reports.map((r) => (
          <li key={r.id} style={{ marginBottom: "10px" }}>
            <strong>{r.title}</strong>: {r.content}
            <br />
            <button onClick={() => handleEdit(r)} disabled={!canEdit}>
              Edit
            </button>
            <button onClick={() => handleDelete(r)} disabled={!canEdit}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
