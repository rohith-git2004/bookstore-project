import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from '../components/AdminSideBar'
import { FaPen } from 'react-icons/fa'
import { MdMargin } from 'react-icons/md'
function AdminProfile() {
  return (
     <>
    <AdminHeader/>
    <div className='md:grid grid-cols-5'>
      <div className="col-span-1">
        <AdminSideBar/>
      </div>
      <div className="col-span-4 p-4">
        <h1 className="text-center my-5 font-bold text-3xl">Settings</h1>
        <div className="md:grid grid-cols-2 items-center mt-10 gap-10">
          {/* text */}
          <div className='p-5'>
            <h2 className='text-xl font-bold mt-5 mb-3'>Welcome to Your Admin Account Settings</h2>
            <p className='text-justify mb-5'>
              Here you can manage all aspects of your personal account:
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate molestias expedita dicta illo sunt illum sapiente mollitia recusandae adipisci modi earum numquam unde veritatis fugit, dolore hic sed quibusdam tempore?
              Totam nemo suscipit mollitia magnam dolor quae nihil sit soluta modi voluptatum ea vero asperiores, consequatur cumque aperiam impedit, quasi dolorem iure blanditiis, eius nesciunt atque consectetur. Ullam, accusamus provident. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Iste odit enim est dolore totam cupiditate facilis adipisci, cum soluta illo voluptatum neque molestiae harum dolores, quo amet ipsum! Corporis
            </p>
            <p className='font-bold mb-2'>
              👤 Account Settings
            </p>
            <ul>
              <li>Profile Information: Update your name, contact details, profile picture, and role.</li>
              <li>Login Credentials: Change your email, username, and password for improved security.</li>
              <li>Activity Logs: Review recent login sessions, device history, and system actions performed under your account.</li>
            </ul>
          </div>
          {/* form */}
          <div className="flex justify-center items-center  flex-col rounded shadow bg-blue-200 p-10 me-0 md:me-10">
                    {/* image */}
                        <label htmlFor="uploadImg">
                            <input type="file" id='uploadImg' hidden />
                            <img style={{width:'150px' ,height:'150px',borderRadius:'50%'}} src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
                        </label>
                        <button style={{marginTop:'-25px'}} className='bg-yellow-300 p-2 text-white rounded'><FaPen/></button>
                    {/* name */}
                    <div className="mt-10 mb-3 w-full px-5">
                        <input type="text" placeholder='Username' className=' bg-white p-2 rounded w-full' />
                    </div>
                    {/* password */}
                    <div className="mb-3 w-full px-5">
                        <input type="password" placeholder='New Password' className=' bg-white p-2 rounded w-full' />
                    </div>
                    <div className="mb-3 w-full px-5">
                        <input type="password" placeholder='confirm Password' className='bg-white p-2 rounded w-full' />
                    </div>
                    {/* button */}
                    <div className="mb-3 flex justify-center px-5 w-full mt-5">
                        <button className='border px-3 py-2 rounded bg-red-600 text-white hover:bg-white hover:text-red-600  hover:border-red-600'>RESET</button>
                        <button className='border px-3 py-2 rounded bg-blue-600 text-white hover:bg-white hover:text-blue-600  hover:border-blue-600 ms-5'>UPDATE</button>
                        <button></button>
                    </div>
                </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default AdminProfile