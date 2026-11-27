"use client"
import React, { useState } from 'react'

const Counter = () => {
   
    const [number  , setNumber] = useState(0)

  return (
    <div>
        Counter {number}
    <br />

        <button onClick={() => setNumber(number+1)} className='space-x-20 mr-2'>Increase</button>
        <button onClick={() => setNumber(number-1)} className='space-x-5'>decrease</button>
    </div>
  )
}

export default Counter