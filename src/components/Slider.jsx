import React, { useEffect, useRef, useState } from 'react'
import GlobalApi from "./../Services/GlobalApi"
import { HiChevronLeft, HiChevronRight} from 'react-icons/hi2'

const IMAGE_BASE_URL="https://image.tmdb.org/t/p/original"

const screenWidth=window.innerWidth;

export default function Slider() {

    const[movieList,setMovieList]=useState([])
    const elementRef=useRef()

    useEffect(()=>{
        getTrendingMovies()
    },[])

    // const getTrendingMovies=async()=>{
    //     await GlobalApi.getTrendingVideos.then( resp=>{
    //         console.log(resp)
    //     })
    // }

 const getTrendingMovies = async () => {
    try {
      const resp = await GlobalApi.getTrendingVideos(); // call the API function
    //   const result=resp.data.results
      console.log(resp.results); // log array of movies/TV shows
      setMovieList(resp.results)
    } catch (error) {
      console.error("Error fetching trending videos:", error);
    }
  };

  const SliderRight=(element)=>{
    element.scrollLeft+=screenWidth-110
  }
  const SliderLeft=(element)=>{
    element.scrollLeft-=screenWidth-110
  }

  return (
    <div>
        <HiChevronLeft className='hidden md:block text-white text-[30px] absolute mx-8 mt-[150px] cursor-pointer' onClick={()=>SliderLeft(elementRef.current)} ></HiChevronLeft>
        <HiChevronRight className=' hidden md:block text-white text-[30px] absolute mx-8 mt-[150px] right-0 cursor-pointer'onClick={()=>SliderRight(elementRef.current)} ></HiChevronRight>
    <div className='flex overflow-x-auto scrollbar-hide scroll-smooth px-16 py-4' ref={elementRef}>
        {
            movieList.map((item,index)=>(
                <img src={IMAGE_BASE_URL+item.backdrop_path} className='min-w-full md:h-[310px] object-cover 
                object-left-top mr-5 rounded-mg hover:border-[4px] border-gray-400 ransition-all duration-100 ease-in-out'></img>
            ))
        }
    </div>
    </div>
  )
}
