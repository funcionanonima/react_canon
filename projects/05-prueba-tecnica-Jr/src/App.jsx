import { useState, useCallback } from 'react'
import debounce from 'just-debounce-it'

import './App.css'
import { Movies } from '../src/components/Movies'
import { useListMovies } from './hooks/useListMovies'
import { useFormMovies } from './hooks/useFormMovies'
import { Loading } from './components/Loading'

function App() {
  const [sort, setSort] = useState(false)
  const [loading, setLoading] = useState(false)

  const { queryString, setQueryString, error } = useFormMovies()
  const { movies, getMovies } = useListMovies({ queryString, sort })

  const handleOnSubmit = e => {
    // Alternativa a useRef || "forma" controlada, en caso de tener varios inputs por capturar
    //const fields = Object.fromEntries(new FormData(e.target))
    e.preventDefault()
    getMovies({ queryString })
  }

  const handleOnChange = e => {
    e.preventDefault()
    setLoading(true)
    const newQuery = e.target.value
    setQueryString(newQuery)
    debouncedQuery(newQuery)
    setLoading(false)
  }

  const handleOnSort = () => {
    setSort(!sort)
  }

  const debouncedQuery = useCallback(
    debounce(queryString => {
      getMovies({ queryString })
    }, 500)
    , [getMovies]
  )

  return (
    <div className='page'>
      <header>
        <h1>Movie's Finder</h1>
        <form onSubmit={handleOnSubmit}>
          <input
            style={{ border: '1px solid white', borderColor: error ? 'red' : 'white' }}
            onChange={handleOnChange}
            value={queryString}
            name='query'
            type="text"
            placeholder='Avengerz, Matrix...'
          />
          {/* <input name='query2' type="text" placeholder='Avengerz, Matrix...' /> */}
          <input type="checkbox" name="sort" onChange={handleOnSort} checked={sort} />
          <button type='submit'>Buscar</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </header>
      <main>
        {
          loading
            ?
            <Loading />
            :
            <Movies movies={movies} />
        }
      </main>
    </div>
  )
}

export default App
