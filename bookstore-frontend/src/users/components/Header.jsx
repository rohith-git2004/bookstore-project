import React, { useState } from 'react'
import { useEffect } from 'react'
import { FaAddressCard, FaBars, FaFacebook, FaInstagram, FaPowerOff, FaUser,  } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

function Header() {
  const [listStatus,setListStatus] = useState(false)//modbile menu bar (dropdown)
  const [dp,setDp]=useState("")
  const [token,setToken]= useState("")
  const [dropdown,setDropDown]= useState(false)

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setDp(user.picture)
    }
  },[token])// why token : because before login the header show button ,if a person log then user have token so the header must reload

  const menuBtnClick =()=>{
    setListStatus(!listStatus)
  }
  return (
    <>
    {/* header upper part - Title &login */}
    <div className="grid grid-cols-3 p-3">
        {/* logo with title */}
        <div className="flex items-center">
            <img width={'70px'} height={'70px'} src="https://vectorified.com/images/book-icon-png-18.png" alt="logo" />
            <h1 className="text 2xl font-bold ms-2 md:hidden">BOOKSTORE</h1>
        </div>
        {/* title */}
        <div className="md:flex justify-center items-center hidden">
            <h1 className="text-3xl font-bold">BOOKSTORE</h1>
        </div>
        {/* login */}
        <div className="md:flex justify-end items-center hidden">
            {/* insta,facebook,twiter */}
            <FaInstagram/>
            <FaFacebook className='mx-1'/>
            <FaXTwitter/>
            {/* login */}
            {
              !token?
              <Link to={'/login'} className='ms-2 border rounded py-1 px-2 hover:bg-black hover:text-white flex items-center me-1'><FaUser/> Login</Link>
              :
              <div className="relative inline-block texxt-left ms-2">
                <button onClick={()=>setDropDown(!dropdown)} className="w-full bg-white px-3 py-2 shadow hover:bg-gray-50">
                  <img style={{ width:'40px',height:'40px', borderRadius:'50%'}}  src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
                </button>
                {dropdown&&
                  <div className="absolute right-0 z-10 mt-2 w-40 rounded-md bg-white shadow-lg origin-top-right ring-1 ring-black/5 focus:outline-hidden">
                  <Link to={'/user/profile'} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaAddressCard className='me-2'/> Profile</Link>
                  <button className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaPowerOff className='me-2'/>Logout</button>
                </div>
                }
              </div>
            }
        </div>
    </div>
    {/* lower part - login button, menu & links */}
    <nav className='w-full p-2 bg-black text-white md:flex justify-center items-center'>
      {/* menu bar & login button in mobile screen */}
      <div className="flex justify-between items-center md:hidden m-3">
        {/* menu */}
        <button onClick={menuBtnClick}><FaBars/></button>
        {/* login */}
        {
              !token?
              <Link to={'/login'} className='ms-2 border rounded py-1 px-2 hover:bg-black hover:text-white flex items-center me-1'><FaUser/> Login</Link>
              :
              <div className="relative inline-block texxt-left ms-2">
                <button onClick={()=>setDropDown(!dropdown)} className="w-full bg-white px-3 py-2 shadow hover:bg-gray-50">
                  <img style={{ width:'40px',height:'40px', borderRadius:'50%'}}  src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
                </button>
                {dropdown&&
                  <div className="absolute right-0 z-10 mt-2 w-40 rounded-md bg-white shadow-lg origin-top-right ring-1 ring-black/5 focus:outline-hidden">
                  <Link to={'/user/profile'} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaAddressCard className='me-2'/> Profile</Link>
                  <button className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaPowerOff className='me-2'/>Logout</button>
                </div>
                }
              </div>
            }
      </div>
      {/* ul - link  */}
      <ul className={listStatus?"flex flex-col":"md:flex justify-center items-center font-semibold hidden"}>
        <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/'} className='md:mx-4'>HOME</Link></li>
        <li className='md:mx-4 my-3 md:my-0'><Link to={'/book'} >BOOKS</Link></li>
        <li className='md:mx-4 mb-3 md:mb-0'><Link to={'/contact'}>CONTACT
        </Link></li>
      </ul>
    </nav>
    </>
  )
}

export default Header