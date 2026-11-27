"use client"
import React, { useState } from 'react'

const Greeting = () => {
    const [name , setName] = useState("")
    const [info , setInfo] = useState("")
    function submit() { 
        // setInfo("hello " + name)
        alert("hello mate")
    }
  return (
    <div>
        <input type='text' className='border-2 mr-2' value={name} onChange={(e) => setName(e.target.value)} />
        
        <button onClick={submit()} className='bg-red-400 px-10'>Click</button>
        <br />
        <h4>{info}</h4>
    </div>
  )
}

export default Greeting