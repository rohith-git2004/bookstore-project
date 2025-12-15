import React, { useState } from 'react'
import Footer from '../../components/Footer'
import Header from '../components/Header'
import { FaBackward, FaCamera, FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { FaX } from 'react-icons/fa6'


function View() {
  const [modalStatus,setModalStatus] = useState(false)
  return (
    <>
    <Header/>
    <div className="md:m-10">
      <div className="shadow border border-gray-200 rounded p-5">
        <div className="md:grid grid-cols-4 gap-x-10">
          {/* img */}
          <div className="col-span-1">
            <img className='w-full' src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
          </div>
          {/* book details column */}
          <div className="col-span-3">
            <div className="flex items-center justify-between mt-5 md:mt-0">
              <h1 className="text-xl font-black">Book Title</h1>
              <button onClick={()=>setModalStatus(true)}  className="text-gray-500"><FaEye/></button>
            </div>
            <p className="my-3 text-blue-800">- Auther</p>
            <div className="md:grid grid-cols-3 gap-5 my-10">
              <p className="font-bold">
                Publisher :
              </p>
              <p className="font-bold">
                Language :
              </p>
              <p className="font-bold">
                No. of pages :
              </p>
              <p className="font-bold">
                Orginal Price :
              </p>
              <p className="font-bold">
                ISBN :
              </p>
              <p className="font-bold">
                Category :
              </p>
              <p className="font-bold">
                seller :
              </p>
            </div>
            <p className="font-bold text-lg">
              Abstract 
            </p>
          <div className="flex justify-end p-5 gap-5">
            <Link className='bg-blue-600 px-4 py-1 flex gap-2 items-center rounded text-white' to={'/books'}><FaBackward/> Back</Link>
            <Link className='bg-green-600 px-4 py-1 rounded text-white'>Buy $ price</Link>
          </div>
          </div>
        </div>
      </div>
    </div>
    {/* modal */}
    {modalStatus&&
      <div onClick={()=>setModalStatus(false)}  className="relative z-10">
      <div className="bg-gray-500/75 fixed inset-0">   {/*inset -0: means all side paddinfg and margine become -0 */}
      <div className="flex justify-center items-center min-h-screen">
        <div className="bg-white rounded-2xl md:w-250 w-100">
          {/* modal title */}
          <div className="bg-black text-white p-4 flex justify-between items-center">
            <h3>Books Images</h3>
            <FaX onClick={()=>setModalStatus(false)} />
          </div>
          {/* modal body */}
          <div className="relative p-5">
            <p className="text-blue-700 flex items-center gap-2"> <FaCamera/> Camera Clicks of the book in the hand of seller </p>
            {/* book images in row */}
            <div className="md:flex  flex-wrap my-4 ">
              <img className='md:w-75 w-25 md:me-2 mb-3 md:ms-6 ms-0 md:mb-0' src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
    }
    <Footer/>
    </>
  )
}

export default View