export default function AnalyticsMenu({ role }: { role: string }) {
  const canEdit = role === "superadmin";

  const handleEditAnalytics = () => {
    if (!canEdit) return;
    alert("Edit Analytics functionality here");
  };

  return (
    <div>
      <h2>Analytics</h2>
      <p>{canEdit ? "Full access" : "View only"}</p>
      <button onClick={handleEditAnalytics} disabled={!canEdit}>
        Edit Analytics
      </button>
    </div>
  );
}
