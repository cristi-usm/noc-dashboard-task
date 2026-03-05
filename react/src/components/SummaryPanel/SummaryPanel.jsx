import React from "react";

const SummaryPanel = ({ devices, onEmergencyReboot }) => {
  const activeCount = devices.filter((d) => d.status === "Active").length;
  const criticalCount = devices.filter((d) => d.status === "Critical").length;
  const warningCount = devices.filter((d) => d.status === "Warning").length;

  return (
    <div>
      <div>
        <div>
          <span>Active Devices:</span>
          <span>{activeCount}</span>
        </div>
        <div>
          <span>Warning Devices:</span>
          <span>{warningCount}</span>
        </div>
        <div>
          <span>Critical Devices:</span>
          <span>{criticalCount}</span>
        </div>
      </div>
      <button onClick={onEmergencyReboot}>Emergency Reboot All</button>
    </div>
  );
};

export default SummaryPanel;
