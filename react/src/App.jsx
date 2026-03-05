import { useState } from "react";
import "./App.css";
import DeviceCard from "./components/DeviceCard/DeviceCard";
import SummaryPanel from "./components/SummaryPanel/SummaryPanel";
import data from "./data/devices.json";

function App() {
  const [devices, setDevices] = useState(data);

  function handleSimulate(id) {
    setDevices(
      devices.map((d) => {
        if (d.id == id) {
          if (d.load + 10 >= 100) d.load = 100;
          else d.load += 10;
          if (d.load < 70) d.status = "Active";
          else if (d.load < 90) d.status = "Warning";
          else d.status = "Critical";
        }
        return d;
      }),
    );
  }

  function handleFlush(id) {
    setDevices(
      devices.map((d) => {
        if (d.id == id) {
          if (d.load - 20 <= 0) d.load = 0;
          else d.load -= 20;
          if (d.load < 70) d.status = "Active";
          else if (d.load < 90) d.status = "Warning";
          else d.status = "Critical";
        }
        return d;
      }),
    );
  }

  function handleEmergencyReboot() {
    setDevices(
      devices.map((d) => {
        d.load = 0;
        d.status = "Active";
        return d;
      }),
    );
  }

  return (
    <>
      <SummaryPanel
        devices={devices}
        onEmergencyReboot={handleEmergencyReboot}
      />
      <div>
        {devices.map((card, index) => {
          return (
            <DeviceCard
              key={index}
              id={card.id}
              name={card.name}
              type={card.type}
              status={card.status}
              load={card.load}
              onSimulate={handleSimulate}
              onFlush={handleFlush}
            />
          );
        })}
      </div>
    </>
  );
}

export default App;
