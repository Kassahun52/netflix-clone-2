import axios from "axios"




const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    params: {
         api_key: "8151ab0ec25431d3e7bd9e22b2e56042",
         language: "en-US",
    },
})

export default instance