import axios from 'axios'
import { Item, ImdbRef } from "../../classes/"

function fetchMovie(imdb_ref, item) {
    setLoading(true)

    return axios
    .get("https://api.imdbapi.dev/titles/" +imdb_ref)
    .then((res) => {
        const newMovie = new ImdbRef({
            id: item? item.id? item.id : item.imdb_ref : '',
            imdb_ref: imdb_ref,
            name: (res.data.hasOwnProperty('primaryTitle') && typeof(res.data.primaryTitle)==='string') ? res.data.primaryTitle : 'title',
            icon: (res.data.hasOwnProperty('primaryImage') && typeof(res.data.primaryImage)==='object') ? res.data.primaryImage.url : item.icon,
            type: 'imdb_ref',
            path: `https://www.imdb.com/title/${imdb_ref}`,
            color: item? item.color? item.color : 'white' : 'white',
            description: (res.data.hasOwnProperty('plot') && typeof(res.data.plot)==='string') ? res.data.plot : '',
            body: (res.data.hasOwnProperty('body') && typeof(res.data.body)==='string') ? res.data.body : '',
            certificate: '',
            release_year: (res.data.hasOwnProperty('startYear') && typeof(res.data.startYear)==='number') ? res.data.startYear : 1000,
            runtime: (res.data.hasOwnProperty('runtimeSeconds') && typeof(res.data.runtimeSeconds)==='number') ? res.data.runtimeSeconds : 0,
            rating: (res.data.hasOwnProperty('rating') && typeof(res.data.rating)==='object') ? res.data.rating.aggregateRating : 0.0,
            metascore: (res.data.hasOwnProperty('metacritic') && typeof(res.data.metacritic)==='object') ? res.data.metacritic.score : 0.0,
            directors: (res.data.hasOwnProperty('directors')) ? res.data.directors : [],
            writers: (res.data.hasOwnProperty('writers')) ? res.data.writers : [],
            stars: (res.data.hasOwnProperty('stars')) ? res.data.stars : []
        })

        return newMovie
    })
}

export { fetchMovie }