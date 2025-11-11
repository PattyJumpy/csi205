const Value = ({ name, initail, type, value, setValue }) => {
    // const [value, setValue] = useState(0);

    // useEffect(() => {
    //     setValue(initail || 0);
    // }, [initail])

    return (
        <div className="justify-content-center border border-black border-2 rounded-3 p-1 bg-secondary-subtle mt-3 mb-2" style={{ width: '130px', height: '70px' }}>
            <h1 className="text-primary text-center fs-6 fw-bold">{name || 'VALUE'}</h1>
            <div className="d-flex justify-content-between align-items-center gap-2">
                <button className="btn btn-danger d-flex justify-content-center align-items-center"
                    style={{ width: '20px', height: '25px' }}
                    onClick={() => setValue(value - 1)}>
                    &minus;
                </button>
                <div className="fs-10 fw-bold ">{type === 'real' ? value.toFixed(2) : Math.round(value)}</div>
                <button className="btn btn-success d-flex justify-content-center align-items-center"
                    style={{ width: '20px', height: '25px' }}
                    onClick={() => setValue(value + 1)}>
                    +
                </button>
            </div>
        </div >
    )

}

export default Value
