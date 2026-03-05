export function StatsPanel({ activeCount, criticalCount, onRebootAll }) {
    return (
      <div style={{ padding: 12, margin: 12, border: "2px solid black", borderRadius: 10 }}>
        <h2>Network Stats</h2>
        <p>Active Devices: {activeCount}</p>
        <p>Critical Devices: {criticalCount}</p>
  
        <button onClick={onRebootAll}>Emergency Reboot All</button>
      </div>
    );
  }