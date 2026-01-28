export default function SettingsMenu() {
  const handleEditSettings = () => {
    alert("Edit Settings functionality here");
  };

  return (
    <div>
      <h2>Settings</h2>
      <p>Only SuperAdmin can edit settings</p>
      <button onClick={handleEditSettings}>Edit Settings</button>
    </div>
  );
}
