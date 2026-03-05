export const Device = ({name, type, status, load, increaseLoad, decreaseLoad}) => {
    return (
        <div className="device">
            <p>{status}</p>
            <h1>{name}</h1>
            <p>{type}</p>
            <p>{load}%</p>
            <div>
                <button onClick={()=>increaseLoad()}>Simulate Traffic</button>
                <button onClick={decreaseLoad}>Fluch Cache</button>
            </div>
        </div>
    )
}