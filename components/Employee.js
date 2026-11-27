"use client"
import React from 'react'

const Employee = ({name , salary , job,OnGreet}) => {
  return (
    <div>
          <h1>His name is : {name}</h1>
          <h5>His Job is : {job}</h5>
          <h6>His Salary is : {salary}</h6>

          <button onClick={OnGreet}>sayHello</button>
    </div>
  )
}

export default Employee