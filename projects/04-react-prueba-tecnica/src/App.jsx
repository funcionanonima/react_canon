import React from 'react'

import './App.css'

import { useRandomCatFact } from '../hooks/useRandomCatFact'
import { useImageCatFact } from '../hooks/useImageCatFact'

export const App = () => {
  const { fact, newRandomFact } = useRandomCatFact()
  const { image, loading } = useImageCatFact({ fact })

  const handleClick = () => {
    newRandomFact()
  }

  return (
    <main>
      <h2>Pussy's App</h2>
      <button onClick={handleClick}>New fact</button>
      <section>
        {fact && <p className='fact'>{fact}</p>}
        {
          loading
            ? <Loading />
            : <Image image={image} />
        }
      </section>
    </main>
  )
}

const Image = ({ image }) => {
  return (
    <img
      src={image}
      alt='Image showing first three characters of a cat fact'
    />
  )
}

const Loading = () => {
  return (
    <div className='lds-dual-ring' />
  )
}
