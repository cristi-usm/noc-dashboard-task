export default function Device({ id, name, type, status, load, add, remove }) {
    return (<>
    <div style={{ borderWidth: "5px", borderStyle: "solid", borderColor: status == "Active" ? "green" : (status == "Warning" ? "orange" : "red") }}>
        <div>name: {name}</div>
        <div>type: {type}</div>
        <div>status: {status}</div>
        <div>load: {load}</div>
        <button onClick={() => remove(id)}>Flush cache</button>
        <button onClick={() => add(id)}>Simulate trafic</button>
    </div>
    </>)
}