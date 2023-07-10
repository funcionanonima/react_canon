import React from 'react'

const ListMovies = ({ movies }) => {
  return (
    <div className='movies'>
      {movies.map(movie => (
        <div className='movie' key={movie.id}>
          <h6>{movie.title}</h6>
          <p>{movie.date ? movie.date : '2023'}</p>
          <img src={`https://image.tmdb.org/t/p/original/${movie.image}`} alt={movie.title} />
          <progress className='rate' value={movie.rate} max="10"></progress>
        </div>
      ))}
    </div>
  )
}

const NoMovies = () => {
  return (
    <h2>Nothing to show</h2>
  )
}

export const Movies = ({ movies }) => {
  const hasMovies = movies?.length > 0
  return hasMovies ? <ListMovies movies={movies} /> : <NoMovies />
}