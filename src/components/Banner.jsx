import { useState, useEffect } from "react"
import axios from "../axios"
import requests from "../requests"
import "./Banner.css"

function Banner() {
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    axios.get(requests.fetchNetflixOriginals).then((response) => {
      setMovie(
        response.data.results[
          Math.floor(Math.random() * response.data.results.length)
        ]
      )
    })
  }, [])

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url("https://image.tmdb.org/t/p/original${movie?.backdrop_path}")`,
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <p className="banner__description">{movie?.overview}</p>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
      </div>
      <div className="banner__fadeBottom" />
    </div>
  )
}

export default Banner