export default function Bar({ active, critical, reboot }) {
    return (<>
    <div>Active: {active}</div>
    <div>Critical: {critical}</div>
    <button onClick={reboot}>Emergency Reboot All</button>
    </>)
}