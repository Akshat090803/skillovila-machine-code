import { useEffect, useRef, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchComponent from "./components/SearchComponent";
import Pagination from "./components/Pagination";


function App() {
 
  const api = `https://pokeapi.co/api/v2/pokemon`;
  const [loading,setLoading] = useState(false);
  const [data,setData] = useState([])
  const [error,setError] = useState('');

  const [query,setQuery] = useState('')

  const totalPages= useRef(1);

  const [currPage,setCurrPage] = useState()

  const fetchData = async ()=>{
     try {
      
      const resposne = await fetch(api);

      if(!resposne.ok){
        throw new Error(`Something went wrong. Status code: ${resposne.status}`);
      }

      const apiData = await resposne.json();
        totalPages.current = apiData.count;
        setData(apiData.results);
     } catch (error) {
          setError(error?.message || 'Something went wrong');
     }finally{
      setLoading(false);
     }
  }

  const color1={
    bg:'#FFFAEB',
    badge:'#F0E7FD',
    circle:'#D9D9D9',
    text:'black'
  }
  const color2={
    bg:'#E1DFFF',
    badge:'#F0E7FD',
    circle:'#C0BBFF',
    text:'#2A085E'
  }

  let filteredData= data.filter((item)=>{
    return item.name.toLowerCase().includes(query.toLowerCase());
  })

  // console.log('fil',filteredData)
  // console.log('query',query)
  useEffect(()=>{
   fetchData();
  },[])
  return (
    <>
     <div className="container">
      <header className="header">Pokemon Listing</header>
     
       <div className="cardsContainer">

        <SearchComponent value={query} setValue={setQuery}/>
            
          {loading && <h2>Loading....</h2>}
           {
            !loading &&  <div className="cardsList">
                {
                
                  filteredData.length ? filteredData?.map((item,ind)=>{
                    const evenRow = Math.floor((ind /6))%2===0;
                    return <PokemonCard key={ind} item={item} colors={!evenRow ? color2 : color1}  />
                  }) : <div className="notFound">
                    <h2>No Such pokemon found</h2>
                  </div>
                }
            </div>
           }
           <Pagination totalPages={totalPages} windowSize={6} currPage={currPage} setCurrPage={setCurrPage}/>
       </div>
     </div>
    </>
  )
}

export default App
