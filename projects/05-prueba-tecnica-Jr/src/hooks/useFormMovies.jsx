import { useState, useEffect, useRef } from 'react'

export const useFormMovies = () => {
    const [queryString, setQueryString] = useState('')
    const [error, setError] = useState(null)
    const isFirstInput = useRef(true)

    useEffect(() => {
        // useRef flag para el primer uso del input y validar
        if (isFirstInput.current) {
            isFirstInput.current = queryString === ''
            return
        }
        if (queryString === '') {
            setError('Search Field cannot be blank.')
            return
        }
        if (queryString.length < 3) {
            setError('Movie title cannot be less than 3 characters')
            return
        }
        setError(null)
    }, [queryString])

    return { queryString, setQueryString, error }
}