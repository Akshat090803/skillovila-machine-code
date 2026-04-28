import React from 'react'

const Pagination = ({totalPages,currPage,setCurrPage,windowSize=5}) => {


  const getPages = () => {
    let start = Math.max(1,currPage-Math.floor(windowSize/2));

    let end = start +  windowSize - 1;

    if(end > totalPages){
      end = totalPages;
      start = Math.max(1,end-windowSize + 1);
    }


    return Array.from({
      length : end - start + 1
    },
  (_,ind)=>start + ind)
  }

  const pages = getPages()
  return (
    <div style={{marginTop:"20px"}}>

      <button disabled={currPage===1} onClick={()=>setCurrPage(p=>p-1)}>Prev</button>

      {
        pages.map((page)=>{
          return <button key={page} style={{
            margin:'0 5px',
            backgroundColor: page ===currPage ? "#D9D9D9" : "#F0E7FD"
          }}>
           {page}
          </button>
        })
      }

      <button disabled={currPage===totalPages} onClick={()=>setCurrPage(p=>p+1)}>Next</button>

    </div>
  )
}

export default Pagination