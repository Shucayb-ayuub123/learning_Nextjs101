"use client"
import React, { useEffect, useState } from 'react'

const Loading = () => {
  const [Products, setProducts] = useState([])
  const [error, setError] = useState()
  const [Loading, setLoading] = useState(true)
  useEffect(() => {
    async function FetchProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products")
        if (!response.ok) {
          throw new Error("Failed the request")
        }
        const data = await response.json()
        setProducts(data)

      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    FetchProducts()
  }, [])

  if (Loading) {
    return <p>Loading Products...</p>
  }

  if (error) {
    return <p>Error {error}</p>
  }

  return (
    <div>
      {Products.map((product) => (
        <div key={product.id}>
          <br />
          <h5 >
            Title :  {product.title}
          </h5>
          <h5 >
            Price : {product.price}
          </h5>
          <hr className='w-50' />
          <br />
        </div>
      ))}
    </div>
  )
}

export default Loading