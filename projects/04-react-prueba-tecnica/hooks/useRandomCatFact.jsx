import { useState, useEffect } from 'react'

import { getRandomFact } from '../services/facts'

const CAT_ENDPOINT_RANDOM_FACT = 'https://catfact.ninja/fact'

export const useRandomCatFact = () => {
  const [fact, setFact] = useState()

  const newRandomFact = async () => (setFact(await getRandomFact({ endPoint: CAT_ENDPOINT_RANDOM_FACT })))

  useEffect(() => {
    newRandomFact()
  }, [])

  return { fact, newRandomFact }
}
