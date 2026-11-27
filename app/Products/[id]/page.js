import React from 'react'
import { Suspense } from 'react'

const Products = async ({ params }) => {
    const {id} = await params
  return <div className='p-10'>Product {id}</div>
}

const page = ({ params }) => {
  return (
    <Suspense fallback={<p>Loading....</p>}>
      <Products params={params} />
    </Suspense>
  )
}

export default page


