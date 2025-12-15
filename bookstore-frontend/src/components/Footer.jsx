import React from 'react'
import { FaArrowRight, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <>
    <div className="md:grid grid-cols-3 md:gap-9 bg-black text-white p-10">
      <div>
        <h4 className="font-bold">ABOUT US</h4>
        <p className='text-justify mt-4'>We are passionate about connecting people with stories and knowledge that truly matter. Whether you're a casual reader, a student, or a book lover searching for your next favorite title, we’re here to make your reading journey enjoyable and meaningful.</p>
      </div>
      <div className='md:ms-40 mt-5 md:mt-0 '>
        <h4 className="font-bold">NEWS LETTER</h4>
        <p className='my-5'>Stay updated with our latest trends</p>
        <div className="flex">
          <input type="text" placeholder='Email Id here' className='p-2 bg-white placeholder-gray-400 text-black' />
          <button className="p-2 bg-yellow-400"><FaArrowRight/></button>
        </div>
      </div>
      <div className='md:ms-40 mt-5 md:mt-0  '>
        <h4 className="font-bold">FOLLOW US</h4>
        <p className='my-5'>Let us be social</p>
        <div className="flex">
         <FaFacebook/>
         <FaInstagram className='mx-5'/>
         <FaTwitter className='me-5'/>
         <FaLinkedin/>
        </div>
      </div>
    </div>
    </>
  )
}

export default Footer