import React from 'react';

const PokemonModal = ({ pokemon, onClose }) => {
  const imageUrl = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 rounded-full w-8 h-8 flex items-center justify-center font-bold text-gray-700"
        >
          X
        </button>

        <div className="bg-purple-50 p-8 flex justify-center">
          <img src={imageUrl} alt={pokemon.name} className="h-48 w-48 object-contain" />
        </div>
        
        <div className="p-8">
          <h2 className="text-3xl font-bold capitalize text-center mb-2">{pokemon.name}</h2>
          <div className="flex justify-center gap-2 mb-6">
            {pokemon.types.map(t => (
              <span key={t.type.name} className="bg-purple-200 text-purple-900 px-3 py-1 rounded-full text-sm font-semibold capitalize">
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg border-b pb-2">Base Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {pokemon.stats.map(stat => (
                <div key={stat.stat.name} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                  <span className="capitalize text-gray-600 font-medium">{stat.stat.name}</span>
                  <span className="font-bold">{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;