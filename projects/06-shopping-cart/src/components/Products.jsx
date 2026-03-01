// import { useState } from 'react'
import { AddToCartIcon, RemoveFromCartIcon } from '../components/Icons'
import './Products.css'
import { useCart } from '../hooks/useCart'

export const Products = ({ products }) => {
  const { addToCart, cart, removeFromCart } = useCart()

  const checkProductInCart = product => {
    return cart.some(item => item.id === product.id)
  }

  return (
    <main className='products'>
      <ul>
        {products.slice(0, 6).map(product => {
          const isProductInCart = checkProductInCart(product)
          return (
            <li key={product.id}>
              <img src={product.thumbnail} alt={product.title} />
              <div>
                <strong>{product.title}</strong>
              </div>
              <div className='price'>
                $ {product.price}
              </div>
              <div>
                <button
                  className={isProductInCart ? 'btn-remove' : 'btn-add'}
                  onClick={() => isProductInCart ? removeFromCart(product) : addToCart(product)}>
                  {
                    isProductInCart ? <RemoveFromCartIcon /> : <AddToCartIcon />
                  }
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}