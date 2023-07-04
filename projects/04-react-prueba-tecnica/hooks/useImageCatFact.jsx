import { useEffect, useState } from 'react'

import { getImageByFact } from '../services/facts'

const IMG_ENDPOINT = 'https://cataas.com/cat/says/'

export const useImageCatFact = ({ fact }) => {
  const [image, setImage] = useState()
  const [loading, setLoading] = useState()

  useEffect(() => {
    setLoading(true)
    // Leemos el estado de 'fact'
    // Si no hay nada evitamos que se salga del stack
    if (!fact) return

    // Si hay algo.. continua
    const terms = fact.split(' ', 3).join(' ')
    const endPoint = `${IMG_ENDPOINT}${terms}?width=300`
    const newImage = async () => {
      setImage(await getImageByFact({ endPoint }))
      setLoading(false)
    }
    newImage()
  }, [fact])

  return { image, loading }
}
