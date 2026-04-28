import React from 'react'

const PokemonCard = ({item ,colors}) => {
  return (
    <div className='card' style={{backgroundColor:colors.bg}}>
       <div className='circle' style={{backgroundColor:colors.circle}}></div>
       <span className='badge' style={{backgroundColor:colors.badge , color:colors.text}}>#55</span>

       <div className='pokemonInfo'>
        <h2>{item.name}</h2>
        <p className='type'>{`Type: Grass`}</p>
       </div>
    </div>
  )
}

export default PokemonCard