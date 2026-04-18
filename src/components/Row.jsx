import { useState, useEffect } from "react";
import axios from "../axios";
import "./Row.css"


const IMG_URL = "https://image.tmdb.org/t/p/w185"


function Row({ title, fetchUrl, isLargeRow }) {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    axios.get(fetchUrl).then((response) => {
      setMovies(response.data.results)
    })
  }, [fetchUrl])

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className={`row__poster ${isLargeRow && "row__posterLarge"}`}
            src={`${IMG_URL}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
            alt={movie.name}
          />
        ))}
      </div>
    </div>
  )
}

export default Row
