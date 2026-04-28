import React, { useEffect, useRef } from 'react'

const SearchComponent = ({ value, setValue }) => {
  const inputRef = useRef(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [])

  return (
    <input 
      ref={inputRef} 
      type="text" 
      placeholder="Search Pokémon by exact name or ID..." 
      className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-sm"
      value={value} 
      onChange={(e) => setValue(e.target.value)} 
    />
  )
}

export default SearchComponent