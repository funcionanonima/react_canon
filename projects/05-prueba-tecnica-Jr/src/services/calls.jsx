
export const getMovies = async ({ queryString }) => {
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNGQ4ZTg2ZGU3NjhkMGU0YjkzMGIzYzU0Zjc1ODY4NiIsInN1YiI6IjYwMTAzNGIyYjViYzIxMDAzYjk0NjQzZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.faCiMzzFbtHX94m_4kBDsVI8FrkKPlx-hZ59uo-4JYE'
        },
        queryString
    };

    const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${queryString}&include_adult=false&language=es&page=1`, options)
    const { results } = await response.json()

    const mappedMovies = results?.map(movie => ({
        id: movie.id,
        date: movie.release_date,
        title: movie.original_title ? movie.original_title : movie.name,
        rate: movie.vote_average,
        image: movie.poster_path,
    }))

    return mappedMovies
}