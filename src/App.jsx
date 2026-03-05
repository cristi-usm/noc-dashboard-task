import { useState } from 'react'
import data from './data.json'
import { Device } from './components/Device'
import { Header } from './components/Header';

function App() {
  const [device, setDevice] = useState(data)

  const [currentload, setCurrentLoad] = useState(data[0].load)
  const [currentStatus, setCurrentStatus] = useState(data[0].status)

  function increaseLoad() {
    if (currentload + 10 > 100) {
      setCurrentLoad(100)
    } else setCurrentLoad(currentload => currentload + 10)

    if (currentload + 10 >= 90) {
      setCurrentStatus("Critical")
    } else if (currentload + 10 >= 70 || currentStatus <= 89) {
      setCurrentStatus("Wrarning")
    } else {
      setCurrentStatus("Active")
    }
  }

  function decreaseLoad() {
    if (currentload - 20 < 0) {
      setCurrentLoad(0)
    } else setCurrentLoad(currentload => currentload - 20)

    if (currentload + 10 >= 90) {
      setCurrentStatus("Critical")
    } else if (currentload + 10 >= 70 || currentStatus <= 89) {
      setCurrentStatus("Wrarning")
    } else {
      setCurrentStatus("Active")
    }
  }

  return (
    <>
      <div className="da">
        <Header />
      </div>
      <div className="devicces-container">
        {device.map((dev) => (
          <Device
            key={dev.id}
            {...dev}
            increaseLoad={()=>increaseLoad}
            decreaseLoad={decreaseLoad}
          />
        ))}
      </div>
    </>
  )
}

export default App
