"use client"

const Error = ({error , reset}) => {
  return (
    <div>
        <p>Something goes wrong</p>

        <p>{error.message}</p>

        <button onClick={() => reset()}>Try again</button>
    </div>
  )
}

export default Error