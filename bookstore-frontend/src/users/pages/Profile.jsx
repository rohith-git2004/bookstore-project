import React, { useState } from 'react'
import Footer from '../../components/Footer'
import Header from '../components/Header'
import { FaCircleCheck } from 'react-icons/fa6'
import Edit from '../components/Edit'
import Purchase from '../components/Purchase'
import SellBook from '../components/SellBook'
import BookStatus from '../components/BookStatus'


function Profile() {
  const [tab,setTab]=useState(1)

  return (
    <>
    <Header/>
    {/* black div */}
    <div style={{height:'200px'}} className="bg-black"></div>
    {/* profile image */}
    <div style={{ width:'230px',height:'230px', borderRadius:'50%', marginLeft:'70px', marginTop:'-120px'}} className='bg-white p-3'>
      <img style={{width:'200px' ,height:'200px',borderRadius:'50%'}} src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
    </div>
    {/* name with edit flex */}
    <div className="md:flex justify-between items-center px-5 md:px-20 my-5">
      <h1 className="text-2xl font-bold flex items-center ">username <FaCircleCheck className='text-blue-600 ms-4'/> </h1>
    <Edit/>
    </div>
    <p className="text-justify px-5 md:px-20 my-5">We’re pleased to have you here. Your user profile serves as your personal space within our platform, allowing you to view and manage your account information, update your preferences, and access features designed to enhance your overall experience. From reviewing your activity to customizing your settings, this profile helps ensure that everything you need is organized, accessible, and tailored to you.</p>
    {/* tabs with contents */}
    <div className="md:px-40">
      {/* tabs */}
      <div className="flex justify-center items-center my-8 font-medium text-lg">
        <p onClick={()=>setTab(1)} className={tab==1?'text-blue-600 border-gray-200 border-t border-l border-r p-4 cursor-pointer':' border-gray-200  border-b p-4 cursor-pointer'}>Sell Books</p>
        <p onClick={()=>setTab(2)} className={tab==2?'text-blue-600 border-gray-200 border-t border-l border-r p-4 cursor-pointer':' border-gray-200  border-b p-4 cursor-pointer'}>Book Status</p>
        <p onClick={()=>setTab(3)} className={tab==3?'text-blue-600 border-gray-200 border-t border-l border-r p-4 cursor-pointer':' border-gray-200  border-b p-4 cursor-pointer'}>Purchase History</p>
      </div>
      {/* contents */}
      {
      tab==1&&<div>
        <SellBook/>
      </div>
      }

      {
      tab==2&&<div>
        <BookStatus/>
        </div>
      }

      {
      tab==3&&<div>
        < Purchase/>
        </div>
      }
    </div>
    <Footer/>
    </>
  )
}

export default Profile