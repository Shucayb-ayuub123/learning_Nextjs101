"use client"
import React, { useEffect, useState } from 'react'

const Effect = () => {
 const [username , setUsername] = useState("Ahmed")
  
   useEffect(() => {
       console.log(username)
   } , [username])
 
 
 return (
    <div>

      {username}

      <button onClick={() => setUsername("Ali")}>Change</button>

    </div>
  )
}

export default Effect