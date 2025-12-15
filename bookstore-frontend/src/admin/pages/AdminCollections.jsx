import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from '../components/AdminSideBar'
function AdminCollections() {

  const [tab,setTab]=useState(1)

  return (
    <>
    <AdminHeader/>
    <div className='md:grid grid-cols-5'>
      <div className="col-span-1">
        <AdminSideBar/>
      </div>
      <div className="col-span-4 p-4">
        <h1 className="my-5 text-2xl font-bold text-center">All Collections</h1>
        {/* tabs */}
        <div className="flex my-10 justify-center items-center">
          <p onClick={()=>setTab(1)} className={tab==1?"text-blue-600 cursor-pointer font-bold border-gray-200 text-xl border-t border-l border-r p-3":"font-bold border-gray-200 text-xl border-b p-3"}>Books</p>
          <p onClick={()=>setTab(2)} className={tab==2?"text-blue-600 cursor-pointer font-bold border-gray-200 text-xl border-t border-l border-r p-3":"font-bold border-gray-200 text-xl border-b p-3"}>Users</p>
        </div>
        {/* tab contents */}
        {
          tab===1&&
          <div className='md:grid grid-cols-4 w-full my-5'>
            {/* duplicate book card */}
            <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <h4>$ price</h4>
              <div className='grid mt-3 w-full'><button className='bg-green-500 p-2 text-white'>APPROVE</button></div>
            </div>
          </div>
          </div>
        }
        {
          tab==2&&
          <div>
            <div className="md:grid grid-cols-3 w-full my-5">
              {/* duplicate user cart */}
              <div className="rounded bg-gray-200 p-3 m-2 text-wrap">
                <p className="text-red-600 font-bold">ID : dd3dh3bdfn</p>
                <div className="flex mt-2 text-wrap">
                  {/*user img */}
                  <img width={'70px'} height={'70px'} style={{borderRadius:'50%'}} src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
                  {/* content */}
                  <div className='ms-5 text-wrap'>
                    <h4 className="font-bold text-2xl text-blue-800">user name</h4>
                    <p>demo@gmail</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminCollections