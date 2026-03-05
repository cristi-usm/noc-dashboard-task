import { useState } from "react";
import { DeviceCard } from "./DeviceCard";
import { StatsPanel } from "./StatsPanel";

export default function App() {
  const [devices, setDevices] = useState([
    { id: 1, name: "Core Router Alpha", type: "Router", status: "Active", load: 10 },
    { id: 2, name: "Edge Switch West", type: "Switch", status: "Active", load: 0 },
    { id: 3, name: "Primary Database", type: "Server", status: "Warning", load: 30 },
    { id: 4, name: "External Firewall", type: "Firewall", status: "Critical", load: 0 },
  ]);

  function getStatus(load) {
    if (load >= 90) return "Critical";
    if (load >= 70) return "Warning";
    return "Active";
  }

  function simulateTraffic(id) {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const newLoad = Math.min(d.load + 10, 100);
        return { ...d, load: newLoad, status: getStatus(newLoad) };
      })
    );
  }

  function flushCache(id) {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const newLoad = Math.max(d.load - 20, 0);
        return { ...d, load: newLoad, status: getStatus(newLoad) };
      })
    );
  }

  function rebootAll() {
    setDevices((prev) =>
      prev.map((d) => ({
        ...d,
        load: 0,
        status: "Active",
      }))
    );
  }

  const activeCount = devices.filter((d) => d.status === "Active").length;
  const criticalCount = devices.filter((d) => d.status === "Critical").length;

  return (
    <div>
      <h1>NOC Dashboard</h1>

      <StatsPanel
        activeCount={activeCount}
        criticalCount={criticalCount}
        onRebootAll={rebootAll}
      />

      {devices.map((device) => (
        <DeviceCard
          key={device.id}
          id={device.id}
          name={device.name}
          type={device.type}
          status={device.status}
          load={device.load}
          onSimulateTraffic={simulateTraffic}
          onFlushCache={flushCache}
        />
      ))}
    </div>
  );
}