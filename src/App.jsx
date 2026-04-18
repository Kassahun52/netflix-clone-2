import Header from "./components/Header";
import Banner from "./components/Banner";
import Row from "./components/Row"
import requests from "./requests";
import "./App.css"

function App() {
  return (
    <div className="app">
       <Header />
       <Banner />
       <Row
       title="Nrtflix Originals"
       fetchUrl={requests.fetchNetflixOriginals}
       isLargeRow
       />
       <Row title="Trending Now" fetchUrl={requests. fetchTopRated} />
       <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
      <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
    </div>
  )
}

export default App