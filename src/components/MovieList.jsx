import React, { useEffect, useState ,useRef } from 'react'
import GlobalApi from '../Services/GlobalApi'
import MovieCard from './MovieCard'
import { HiChevronLeft, HiChevronRight} from 'react-icons/hi2'
import HrMovieCard from './HrMovieCard'


function MovieList({genreId,index_}) {

  const[movieList,setMovieList]=useState([])
  const elementRef=useRef()

  const screenWidth=window.innerWidth;


  useEffect(()=>{
    getMovieByGenreId()
  },[])

  // const getMovieByGenreId=async()=>{
  //   await GlobalApi.getMovieByGenreId(genreId).then(resp=>{
  //     setMovielist(resp.results)
  //     // setMovielist(resp.results)
  //   })
  // }

    const getMovieByGenreId = async () => {
    try {
      const resp = await GlobalApi.getMovieByGenreId(genreId)
      console.log("API response:", resp)
      // ✅ Safely extract results
      const results = resp?.data?.results || resp?.results || []
      setMovieList(results)
    } catch (err) {
      console.error("Error fetching movies:", err)
      setMovieList([]) // fallback
    }
  }

    const SliderRight=(element)=>{
    element.scrollLeft+=screenWidth-110
  }
  const SliderLeft=(element)=>{
    element.scrollLeft-=screenWidth-110
  }

  return (
    <div >
      <HiChevronLeft className={`hidden md:block text-white text-[30px] absolute mx-8 left-0 ${index_%3==0?"mt-[80px]":"mt-[150px]"}  cursor-pointer`} onClick={()=>SliderLeft(elementRef.current)} ></HiChevronLeft>
      <HiChevronRight className={` hidden md:block text-white text-[30px] absolute mx-8 ${index_%3==0?"mt-[80px]":"mt-[150px]"}  right-0 cursor-pointer`}onClick={()=>SliderRight(elementRef.current)} ></HiChevronRight>
    <div className='text-white flex scroll-smooth overflow-x-auto scrollbar-hide gap-8 py-5 px-3'  ref={elementRef}>
      {movieList.map((item,index)=>(
        <>
        {index_%3==0?<HrMovieCard movie={item}></HrMovieCard> :<MovieCard movie={item} ></MovieCard>}
        </>
      ))}
    </div>
    </div>
  )
}

export default MovieList