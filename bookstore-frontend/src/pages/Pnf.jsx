import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className='h-screen flex justify-center flex-col items-center'><img width={'25%'} src="https://miro.medium.com/v2/resize:fit:1400/0*GUYQoLJ08bNdTigR.gif" alt="" />
    <h1 className="text-blue-600 text-2xl">Look Like You're Lost!</h1>
    <p>The Page your Searching is not available </p>
    <Link to={'/'} className='btn bg-green-500 px-3 py-2 border border-transparent text-white rounded mt-3 hover:bg-white hover:text-green-500 hover:border-green-500'>Home</Link>
      </div>
  )
}

export default Pnf