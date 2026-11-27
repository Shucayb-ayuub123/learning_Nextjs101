
import React, { Suspense } from 'react'
import Link from 'next/link'
import Counter from '../components/Counter'
import Greeting from '../components/Greeting'
import Form from '../components/Form'
import Employee from '../components/Employee'
import Effect from '../components/Effect';
import Loading from '../components/Loading.js';
import Users from '../components/Users';
import LoginPage from './Login/page'
const page = () => {
  function sayHello(name) {
    return alert("hello " + name)
  }
  // const products = ["Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard","Laptop", "Phone", "Keyboard"];
  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Keyboard", price: 100 },
  ];
  return (
    <div className='p-10'>
      <h1> Welcome to TechWorld Company </h1>
      {/* <p> We provide every thing that comes your main about Tech </p>

      <nav className=' w-100 flex space-x-20 p-10'>
         <Link href={"/"}>Home</Link>
         <Link href={"/about"}>About</Link>
         <Link href={"/Contact"}>Services</Link>
         <Link href={"/Products/Te"}>Products</Link>
        
         <Link href={"/Dashboard"}>Dashboard</Link>
         
         </nav> */}

      {/* <Counter /> */}
      {/* <Greeting /> */}
      {/* 
      <Form /> */}

      <hr className='w-80 space-y-20 mb-3 mt-3' />
      {/* <Employee name={"Shu'aib"} job={"HR"} salary={20000} OnGreet={() => sayHello("Hamda")}/> */}
      {/* <hr className='w-80 space-y-20 mb-3 mt-3'/>
      <Employee name={"Khaalid"} job={"Manager"} salary={30000}/>
      <hr className='w-80 space-y-20 mb-3 mt-3'/>
      <Employee name={"C/nasir"} job={"Casheir"} salary={10000}/> */}

      {/* {products.map((product, index) => (
        <div key={index}>
        
          <h1>{product.name}</h1>
          <h1> his price : $ {product.price}</h1>
          <hr className='w-30'/>
          <br />
        </div>
      ))} */}
      {/* 
      <Effect /> */}

      {/* <Loading /> */}
      {/* <Link href={"/users/1"}>See more</Link> */}
      <LoginPage />
      {/* <Suspense fallback={<p>Loading users ....</p>}>
        <Users />

      </Suspense> */}
    </div>
  )
}

export default page