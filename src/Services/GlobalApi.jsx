// import axios from "axios";

// const movieBaseUrl="https://api.themoviedb.org/3"
// const api_key="287ae987db3c14eaecd8e269956eb308"

// //https://api.themoviedb.org/3/movie/popular?api_key=287ae987db3c14eaecd8e269956eb308

// const getTrendingVideos=axios.get(movieBaseUrl+"/trending/all/day?api_key="+api_key)

// // const getTrendingVideos = axios.get(`${movieBaseUrl}/trending/all/day?api_key=${api_key}`);

// export default getTrendingVideos


import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const api_key = "287ae987db3c14eaecd8e269956eb308";

const movieByGenreBaseURL='https://api.themoviedb.org/3/discover/movie?api_key=287ae987db3c14eaecd8e269956eb308';

const getTrendingVideos = () => {
  return axios
    .get(`${movieBaseUrl}/trending/all/day?api_key=${api_key}`)
    .then(res => res.data)
    .catch(err => {
      console.error("Error fetching trending videos:", err);
      return { results: [] }; // fallback to prevent crashes
    });
};

 const getMovieByGenreId=(id)=>
    axios.get(movieByGenreBaseURL+"&with_genres="+id)

export default{
    getTrendingVideos,
    getMovieByGenreId
}




