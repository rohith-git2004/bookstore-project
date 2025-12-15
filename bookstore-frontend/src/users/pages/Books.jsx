import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router-dom'


function Books() {
  const [showcategoryList,setShowCategoryList] = useState(false)
  return (
    <>
    <Header/>
    {/* login - book page */}
    <>
    {/* book&filter grid */}
    <div className="flex flex-col justify-center items-center">
      {/* Bookstore (heading) */}
      <h1 className="text-3xl font-bold my-5">All Books</h1>
    
    {/* search box */}
    <div className='flex my-5'>
      <input placeholder='Search by Title' type="text" className="border border-gray-400 p-2 text-center w-100" />
      <button className="bg-black p-2 text-white">Search</button>
      </div>
    </div>
     {/* Book &filter row */}
      <div className="md:grid grid-cols-4 md:px-20 p-5 mb-10">
        {/* filter */}
        <div className="col-span-1">
          {/* filter title */}
          <div className="flex justify-between">
            <h1 className="text-2xl font-semibold">Filter</h1>
            <button onClick={()=>setShowCategoryList(!showcategoryList)}on className="text-2xl md:hidden"><FaBars/></button>
          </div>
          {/* filter option */}
          <div className={showcategoryList?"block":"md:block hidden"}>
            <div className="mt-3">
              {/* caregory 1 */}
              <input type="radio" name="filter" id="nofilter" />
            <label htmlFor="nofilter" className='ms-3'>All</label>
            </div>
            {/* category last */}
            <input type="radio" name="filter" id="demo" />
              <label htmlFor="demo" className='ms-3'>category name</label>
          </div>
        </div>
        {/* book row */}
        <div className="col-span-3">
          <div className="md:grid grid-cols-4 mt-5 md:mt-0">
            {/* book card div 1 */}
            <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <Link to={`/books/id/view`} className=' bg-black text-white px-4 py-1 my-2 rounded hover:bg-black/70'>View</Link>
            </div>
          </div>
          {/* book card div 2 */}
          <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <Link to={`/books/id/view`} className=' bg-black text-white px-4 py-1 my-2 rounded hover:bg-black/70'>View</Link>
            </div>
          </div>
          {/* book card div 3 */}
          <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <Link to={`/books/id/view`} className=' bg-black text-white px-4 py-1 my-2 rounded hover:bg-black/70'>View</Link>
            </div>
          </div>
          {/* book card div 4 */}
          <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <Link to={`/books/id/view`} className=' bg-black text-white px-4 py-1 my-2 rounded hover:bg-black/70'>View</Link>
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
    {/* not login - book page */}
    <Footer/>
    </>
  )
}

export default Books