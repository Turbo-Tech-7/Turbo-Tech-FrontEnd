import React from 'react'
import './css/cardrelatorios.css'
import Relatorios from '../assets/relatorios.png'

function CardRelatorios() {
  return (
    <>
      <div className='container_menu1'>
        <div className='div_img1'>
          <div className='fund_relatorios'>
            <img  src={Relatorios} alt="Relatorios" />
          </div>
          <div className='doc'>
            <h2>Relatórios</h2>
            <p>Relatórios financeiros e operacionais</p>
          </div>
        </div>


      </div>
    </>
  )
}

export default CardRelatorios
