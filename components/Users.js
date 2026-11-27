    import React from 'react'
    const Users = async () => {
    const response  = await fetch('https://jsonplaceholder.typicode.com/posts')

    if (!response.ok) {
        throw new Error("Failed to fetch users")
    }

    const data = await response.json()
        return (

        <div>
            {
                data.map((post) => (
                    <div key={post.id} className='min-w-0'>
                        <h5>{post.title}</h5>
                        <h5>{post.body}</h5>
                        <hr className='w-100'/>
                        <br />
                        </div>
                ))
            }
        </div>
    )
    }

    export default Users