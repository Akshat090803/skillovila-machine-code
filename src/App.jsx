import { useEffect, useRef, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchComponent from "./components/SearchComponent";
import Pagination from "./components/Pagination";
import PokemonModal from "./components/PokemonModal";
import useDebounce from "./hooks/useDebounce";

function App() {
  const [loading, setLoading] = useState(false);
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState('');
  
  // Search & Filter State
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500); // 500ms debounce
  const [selectedType, setSelectedType] = useState('');
  const [typesList, setTypesList] = useState([]);

  // Pagination State
  const [currPage, setCurrPage] = useState(1);
  const totalPages = useRef(1);
  const limit = 12;

  // Favorites & Modal State
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('poke-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // Fetch Types for the Filter Dropdown
  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/type')
      .then(res => res.json())
      .then(data => setTypesList(data.results))
      .catch(console.error);
  }, []);

  // Main Data Fetching Logic (Server-side Pagination, Search, and Filtering)
  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        let urlsToFetch = [];

        // 1. Server-Side Search (PokeAPI only supports exact match by name/id)
        if (debouncedQuery) {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${debouncedQuery.toLowerCase()}`);
          if (!res.ok) throw new Error('No Pokémon found with that name');
          const data = await res.json();
          if (isMounted) {
            setPokemons([data]);
            totalPages.current = 1;
            setLoading(false);
          }
          return;
        } 
        
        // 2. Filter by Type
        else if (selectedType) {
          const res = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`);
          const data = await res.json();
          const allOfType = data.pokemon.map(p => p.pokemon);
          totalPages.current = Math.ceil(allOfType.length / limit);
          
          // Apply local pagination since the type endpoint returns everything
          urlsToFetch = allOfType.slice((currPage - 1) * limit, currPage * limit).map(p => p.url);
        } 
        
        // 3. Standard Pagination
        else {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${(currPage - 1) * limit}&limit=${limit}`);
          const data = await res.json();
          totalPages.current = Math.ceil(data.count / limit);
          urlsToFetch = data.results.map(r => r.url);
        }

        // Fetch detailed data for each Pokemon in the current paginated view
        const detailsPromises = urlsToFetch.map(url => fetch(url).then(res => res.json()));
        const detailsData = await Promise.all(detailsPromises);
        
        if (isMounted) setPokemons(detailsData);
      } catch (err) {
        if (isMounted) {
          setPokemons([]);
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, [currPage, debouncedQuery, selectedType]);

  // Reset to page 1 when search or filter changes
  useEffect(() => {
    setCurrPage(1);
  }, [debouncedQuery, selectedType]);

  const toggleFavorite = (id) => {
    let updatedFavorites;
    if (favorites.includes(id)) {
      updatedFavorites = favorites.filter(favId => favId !== id);
    } else {
      updatedFavorites = [...favorites, id];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem('poke-favorites', JSON.stringify(updatedFavorites));
  };

  return (
    <div className="min-h-screen pb-10">
      <header className="bg-purple-900 text-white font-bold text-3xl py-6 text-center shadow-md fixed top-0 w-full z-10">
        Pokédex Lite
      </header>
     
      <div className="pt-32 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Controls Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <SearchComponent value={query} setValue={setQuery} />
          </div>
          <select 
            className="p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {typesList.map(type => (
              <option key={type.name} value={type.name}>{type.name}</option>
            ))}
          </select>
        </div>
            
        {/* Grid Section */}
        {loading && <h2 className="text-2xl font-semibold text-center mt-10">Catching 'em all...</h2>}
        {error && <h2 className="text-2xl font-semibold text-center text-red-600 mt-10">{error}</h2>}
        
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {pokemons.length ? pokemons.map((item) => (
              <PokemonCard 
                key={item.id} 
                item={item} 
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
                onClick={() => setSelectedPokemon(item)}
              />
            )) : (
              <div className="col-span-full text-center text-xl mt-10">No Pokémon found.</div>
            )}
          </div>
        )}

        <Pagination totalPages={totalPages.current} currPage={currPage} setCurrPage={setCurrPage} />
      </div>

      {/* Detail Modal */}
      {selectedPokemon && (
        <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
      )}
    </div>
  )
}

export default App;