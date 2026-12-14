import React from 'react'
import Cards from "../../components/dashboard/Cards";
import Graficos from '../../components/reports/Graficos'
const Finanças = () => {
    return (
        <div className='font-["Poppins"] flex flex-col gap-5  '>
            <div>
                <h2 className="font-semibold text-xl text-temp-1">Finanças</h2>
                <span className='text-bege-2 font-semibold'>Avalie seu rendimento.</span>

            </div>
            <Cards />
            <Graficos />
        </div>
    )
}

export default Finanças
