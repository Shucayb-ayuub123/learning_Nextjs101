import React, { Suspense } from 'react'



const page = async({params}) => {
    const {id} = await params
  return (
    <div>
       <Suspense fallback={<p>Loading ....</p>}>
          <UsersDetails id={id} />
       </Suspense>
    </div>
  )
}

export default page

const UsersDetails = async ({id}) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!response.ok) {
        throw new Error("Request failed")
    }

    const users  = await response.json()


  return (
    <div>
        

                <p>Name  : {users.name} </p>
                <p>Email : {users.email}</p>
            </div>
      
  
  )
}

