import './App.css'
import { useState } from 'react'

import data  from "./data/devices.json"

import { Device } from './components/Device'
import { Bar } from './components/Bar'

function App() {
  const [devices, setDevices] = useState(data)

  function add(id) {
    setDevices(devices.map(d => {
      if(d.id == id) {
        if(d.load + 10 >= 100) d.load = 100; else d.load += 10
        if(d.load < 70) d.status = "Active"; else
        if(d.load < 90) d.status = "Warning"; else d.status = "Critical"
      } 
      return d
    }))
  }

  function remove(id) {
    setDevices(devices.map(d => {
      if(d.id == id) {
        if(d.load - 20 <= 0) d.load = 0; else d.load -= 20
        if(d.load < 70) d.status = "Active"; else
        if(d.load < 90) d.status = "Warning"; else d.status = "Critical"
      }
      return d
    }))
  }

  function reboot() {
    setDevices(devices.map(d => {
      d.load = 0
      d.status = "Active"
      return d
    }))
  }

  return (
    <>
    <Bar
      active={devices.filter(d => d.status === "Active").length}
      critical={devices.filter(d => d.status === "Critical").length}
      reboot={reboot} />

    {devices.map(d => {
      return <Device
        key={d.id}
        id={d.id}
        name={d.name}
        type={d.type}
        status={d.status}
        load={d.load}
        add={add}
        remove={remove} />
    })}
    </>
  )
}

export default App
