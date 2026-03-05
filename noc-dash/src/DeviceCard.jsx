export function DeviceCard({
  id,
  name,
  type,
  status,
  load,
  onSimulateTraffic,
  onFlushCache,
}) {
  const baseStyle = {
    padding: 12,
    margin: 12,
    borderRadius: 10,
    border: "2px solid transparent",
  };

  let cardStyle = baseStyle;

  if (status === "Active") {
    cardStyle = { ...baseStyle, border: "2px solid green" };
  } else if (status === "Warning") {
    cardStyle = { ...baseStyle, border: "2px solid orange" };
  } else if (status === "Critical") {
    cardStyle = { ...baseStyle, border: "2px solid red" };
  }

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p>Type: {type}</p>
      <p>Status: {status}</p>
      <p>Load: {load}%</p>

      <button onClick={() => onSimulateTraffic(id)}>Simulate Traffic</button>
      <button onClick={() => onFlushCache(id)}>Flush Cache</button>
    </div>
  );
}