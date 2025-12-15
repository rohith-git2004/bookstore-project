import React from 'react'
import { FaEnvelope, FaPaperPlane, FaPhone } from 'react-icons/fa'
import { FaLocationDot} from 'react-icons/fa6'

function Contact() {
  return (
    <div className='md:px-40 p-5'>
      <div className="text-center my-5">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p>Thank you for visiting our Contact Us page. We are committed to providing you with a smooth and reliable shopping experience. Whether you need assistance with an order, have a question about our products, or would like more information about our services, our team is here to help. Please feel free to reach out to us with your inquiries — we are dedicated to responding promptly and ensuring your experience with our bookstore is always exceptional.</p>
      </div>
      <div className="md:flex justify-evenly items-center my-10">
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div style={{width:'50px', height:'50px',borderRadius:'50%'}} className="flex items-center justify-center bg-gray-200 me-5">
            <FaLocationDot/>
          </div>
          <p>123 Main Street,Apt 4B,Anytown, CA 91234</p>
        </div>
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div style={{width:'50px', height:'50px',borderRadius:'50%'}} className="flex items-center justify-center bg-gray-200 me-5">
            <FaPhone/>
          </div>
          <p>+91 65437890</p>
        </div>
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div style={{width:'50px', height:'50px',borderRadius:'50%'}} className="flex items-center justify-center bg-gray-200 me-5">
            <FaEnvelope/>
          </div>
          <p>contact@bookstore.com</p>
        </div>
      </div>
      <div className="md:grid grid-cols-2 gap-10 md:px-30 mt-5 md:mt-0">
        {/* form */}
        <div className="bg-gray-200 p-5 rounded">
          <h1 className="text-xl text-center">Send me Message</h1>
          <div className="my-3">
            <input placeholder='name' type="text" className="bg-white p-2 w-full rounded" />
          </div>
          <div className="my-3">
            <input placeholder='E Mail' type="text" className="bg-white p-2 w-full rounded" />
          </div>
          <div className="my-3">
            <textarea placeholder='message' type="text" className="bg-white p-2 w-full rounded" />
          </div>
          <div className="my-3">
            <button className="bg-black p-2 w-full text-white flex justify-center items-center rounded gap-2">Send<FaPaperPlane/></button>
          </div>
        </div>
        
        {/* map */}
        <div className="mt-3 w-full md:mt-0">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.984172422051!2d76.34009657479382!3d10.018164390088167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab%20-%20Python%2C%20Data%20Science%2C%20AI%2C%20ASP.NET%2C%20Flutter%2C%20Software%20Testing%20Training%20Institute%20in%20Kochi!5e0!3m2!1sen!2sin!4v1764372373487!5m2!1sen!2sin" width={"100%"} height={"400px"} style={{border:'0'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  )
}

export default Contact