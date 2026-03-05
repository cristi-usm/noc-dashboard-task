

export const Header= ({activeCount, criticalCount}) =>{



    return (
        <>
            <div className="header-dashboard">
                <p>{activeCount}</p>
                <p>{criticalCount}</p>
            </div>
        </>
    )   
}