"use client"
import React, { useState } from 'react'

const Form = () => {
    const[info , setInfo]  = useState({name : "" , email : "" , password : ""})
    const [toggle , setToggle] = useState(false)

    // function handleSubmit(event) {
    //     event.preventDefault()
    //     alert(` my  name is ${info.name} 
    //             my email is ${info.email} 
    //             my password is ${info.password}
    //             `)
    // }
  return (
    <div>
        {/* <form onSubmit={handleSubmit} className='flex flex-col w-80 space-y-9'>
            <input  type='text' className='border-2 h-10 px-3 rounded-md' placeholder='username'  value={info.name} onChange={(event) => setInfo({ ...info , name : event.target.value})}/>
            <input type='text' className='border-2 h-10 px-3 rounded-md' placeholder='email'  value={info.email} onChange={(event) => setInfo({ ...info , email : event.target.value})} />
            <input  type='text'  className='border-2 h-10 px-3 rounded-md' placeholder='password' value={info.password} onChange={(event) => setInfo({ ...info, password: event.target.value})}/>

            <button type='submit' className='bg-green-500 h-10 rounded-md'>submit</button>
        </form> */}

        {toggle ? <p>welcome to Home</p> : <p>Login</p>}

        <button onClick={() => setToggle(true)}>Login</button>
        <button onClick={() => setToggle(false)}>Logout</button>  
    </div>
  )
}

export default Form