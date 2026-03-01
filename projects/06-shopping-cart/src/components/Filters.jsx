import { useId } from 'react'
import '../components/Filters.css'
import { useFilters } from '../hooks/useFilters'

export const Filters = () => {

  const { setFilters, filters } = useFilters()
  const minPriceFilterId = useId()
  const categoryFilterId = useId()

  const handleChangeMinPrice = (event) => {
    setFilters(prevState => ({
      ...prevState,
      minPrice: event.target.value
    }))
  }

  const handleChangeCategory = (event) => {
    //SE PASAN FUNCIONES NATIVAS DE REACT
    setFilters(prevState => ({
      ...prevState,
      category: event.target.value
    }))
  }

  return (
    <section className="filters">
      <div>
        <input value={filters.minPrice} type="range" id={minPriceFilterId} min="0" max="1000" onChange={handleChangeMinPrice} />
        <span>${filters.minPrice}</span>
      </div>
      <div>
        <label htmlFor={categoryFilterId}>Categoria</label>
        <select name="" id={categoryFilterId} onChange={handleChangeCategory}>
          <option value="all">Todas</option>
          <option value="laptops">Laptops</option>
          <option value="smartphones">Telefonos</option>
        </select>
      </div>
    </section>
  )
}