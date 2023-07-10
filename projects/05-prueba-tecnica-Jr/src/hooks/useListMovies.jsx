import { useCallback, useMemo, useRef, useState } from "react"

import { getMovies as queryResponse } from '../services/calls'

export const useListMovies = ({ queryString, sort }) => {
  const [movies, setMovies] = useState([])

  const previousSearch = useRef(queryString)

  // Se inyecta el parametro en lugar de apsarlo al useMemo 
  // Asi se logra renderizar el metodo una unica vez
  const getMovies = useCallback(async ({ queryString }) => {
    if (previousSearch.current === queryString) return
    previousSearch.current = queryString
    const data = await queryResponse({ queryString })
    setMovies(data)
  }, [])

  const sortedMovies = useMemo(() => {
    return sort
      ? [...movies].sort((a, b) => a.title.localeCompare(b.title))
      : movies
  }, [sort, movies])

  return { movies: sortedMovies, getMovies }
}
