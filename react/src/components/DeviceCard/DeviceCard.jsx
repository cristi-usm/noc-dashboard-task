import React from "react";
import style from "./DeviceCard.module.css";

const DeviceCard = ({
  index,
  id,
  name,
  type,
  status,
  load,
  onSimulate,
  onFlush,
}) => {
  return (
    <div key={index} className={`${style.card} ${style[status]}`}>
      <h3>{name}</h3>
      <p>Type: {type}</p>
      <p>Status:{status}</p>
      <p>Load: {load}%</p>
      <div>
        <button onClick={() => onSimulate(id)}>Simulate Traffic</button>
        <button onClick={() => onFlush(id)}>Flush Cache</button>
      </div>
    </div>
  );
};

export default DeviceCard;
