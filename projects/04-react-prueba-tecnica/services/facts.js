export const getRandomFact = async ({ endPoint }) => {
  const response = await fetch(endPoint)
  const { fact } = await response.json()
  return fact
}

export const getImageByFact = async ({ endPoint }) => {
  const { url } = await fetch(endPoint)
  return url
}
