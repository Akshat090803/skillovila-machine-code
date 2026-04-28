import React, { useEffect, useRef } from 'react'

const SearchComponent = ( {value,setValue}) => {

  const inputRef = useRef(null)

  useEffect(()=>{
 if(inputRef.current){
  inputRef.current.focus();
 }
  },[])
  return (
   <input ref={inputRef} type="text" placeholder='Search Name here...' value={value} onChange={(e)=>setValue(e.target.value)} />
  )
}

export default SearchComponent