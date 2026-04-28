import React from 'react'

const PokemonCard = ({ item, isFavorite, onToggleFavorite, onClick }) => {
  const imageUrl = item.sprites?.other?.['official-artwork']?.front_default || item.sprites?.front_default;

  return (
    <div 
      className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center gap-4 cursor-pointer hover:shadow-xl transition-shadow relative"
      onClick={onClick}
    >
      <button 
        onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
        className="absolute top-4 right-4 text-2xl focus:outline-none"
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <div className="bg-purple-100 h-28 w-28 rounded-full flex items-center justify-center overflow-hidden p-2">
        {imageUrl ? <img src={imageUrl} alt={item.name} className="w-full h-full object-contain" /> : <div className="text-gray-400">No Image</div>}
      </div>
      
      <span className="bg-purple-200 text-purple-900 px-3 py-1 rounded-full text-sm font-semibold">
        #{String(item.id).padStart(3, '0')}
      </span>

      <div className="text-center">
        <h2 className="text-xl font-bold capitalize text-gray-800">{item.name}</h2>
        <p className="text-gray-500 text-sm mt-1 capitalize">
          Type: {item.types.map(t => t.type.name).join(', ')}
        </p>
      </div>
    </div>
  )
}

export default PokemonCard