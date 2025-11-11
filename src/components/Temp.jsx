import { useState, } from 'react'
import Value from './Value'

const Temp = ({ name }) => {

    const [cel, setCel] = useState(0);
    // const [fah, setFah] = useState(32);
    // const [kel, setKel] = useState(273.15);

    const fah = cel * 9 / 5 + 32;
    const kel = cel + 273.15;

    const setFromFah = (f) => setCel((f - 32) * 5 / 9)
    const setFromKel = (k) => setCel(k - 273.15)

    return (
        <div className='border border-black border-2 mx-auto rounded-3 p-2 ' style={{ width: '500px' }}>
            <h1 className='text-center fw-bold'>{name || "Temperature"}</h1>
            <div>
                <div className='d-flex justify-content-center mb-2 gap-5 ' style={{}}>
                    <div className='badge bg-primary fs-5'>{cel.toFixed(2)} &deg;C</div>
                    <div className='badge bg-primary fs-5'>{fah.toFixed(2)} &deg;F</div>
                    <div className='badge bg-primary fs-5'>{kel.toFixed(2)} &deg;K</div>
                </div>
                <div className='d-flex justify-content-center gap-2 ' style={{}}>
                    <Value name={'Celsius'} value={cel} setValue={setCel} type={"real"} />
                    <Value name={'Fahrenheit'} value={fah} setValue={setFromFah} type={"real"} />
                    <Value name={'Kelvin'} value={kel} setValue={setFromKel} type={"real"} />
                </div>
            </div>
        </div>
    )
}

export default Temp