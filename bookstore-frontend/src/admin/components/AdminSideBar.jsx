import React from 'react'
import {  FaBookReader, FaHome } from 'react-icons/fa'
import { FaGears } from 'react-icons/fa6'
import { Link } from 'react-router-dom'


function AdminSideBar() {
  return (
    <div className='bg-blue-200 md:min-h-screen h-fit md:flex flex-col text-center p-1'>
      <div className='my-6 flex justify-center items-center'><img style={{width:'100px' ,height:'100px',borderRadius:'50%'}} src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
      </div>
      <h1 className="text-lg font-bold mb-5">name</h1>
      {/* links */}
      <div className="mt-10 justify-center items-center flex flex-col">
        <div className="mb-3">
          <Link to={'/admin/home'} className='flex items-center'><FaHome className='me-1'/>Dashboard</Link>
        </div>
        <div className="mb-3">
          <Link to={'/admin/resources'} className='flex items-center'><FaBookReader className='me-1'/>Resources</Link>
        </div>
        <div className="mb-3">
          <Link to={'/admin/profile'} className='flex items-center'><FaGears className='me-1'/>Settings</Link>
        </div>
      </div>
    </div>
    
  )
}

export default AdminSideBar