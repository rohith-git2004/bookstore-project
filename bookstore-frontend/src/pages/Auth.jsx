import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import { loginAPI, registerAPI } from '../services/allAPI';

function Auth({insideRegister}) {

const navigate = useNavigate()
const [viewPassword,setViewPassword] = useState(false)

  //stored data from form
const[userDetails,setUserDetails] =useState({
  username:"",email:"",password:""
})
// 

const handleRegister = async (e)=>{
  e.preventDefault() //realdom delay prevention(no page refresh using the method)
  const {username,email,password} =userDetails
  if(email&&password&&username){
    // toast.success("API call")
    try {
      const result = await registerAPI(userDetails)
      console.log(result);
      if(result.status==200){
        toast.success(`Register Successfully...Please Login to our BookStore!!!`)
        setUserDetails({username:"",email:"",password:""})
        navigate('/login')
      }
      else if(result.status==409){
        toast.warning(result.response.data)
        setUserDetails({username:"",email:"",password:""})
        navigate('/login')
      }
      else{
        toast.error("something went wrong")
        console.log(result);
        setUserDetails({username:"",email:"",password:""})
      }
    } catch (err) {
      console.log(err);
      
    }

  }else{
    toast.info("Please fill the form completely!!!")
  }
}

const handleLogin = async (e)=>{
  e.preventDefault() //realdom delay prevention(no page refresh using the method)
  const {email,password} =userDetails
  if(email&&password){
    try {
      //api call
      const result = await loginAPI(userDetails)
      console.log(result);
      if (result.status==200){
        toast.success("Login Successfull")
        sessionStorage.setItem("token",result.data.token)
        sessionStorage.setItem("user",JSON.stringify(result.data.user))
        setTimeout(()=>{
          if(result.data.user.role=="admin"){
            navigate('/admin/home')
          }else{
            navigate('/')
          }
        },2500)
      }else if(result.status==401 || result.status==404){
        toast.warning(result.response.data)
        setUserDetails({username:"",email:"",password:""})
      }else{
        toast.error("something went wrong")
        setUserDetails({username:"",email:"",password:""})
      }
      
    } catch (err) {
      console.log(err);
      
    }

  }else{
    toast.info("Please fill the form completely!!!")
  }
}


  return (
    <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url(/bg-auth.jpg)] bg-cover bg-center'>
      <div className="p-10">
        <h1 className="text-3xl font-bold text-white text-center my-5 shadow-black ">BOOK STORE</h1>
        <div style={{width:'400px'}} className="bg-black/80 rounded text-white p-5 flex flex-col justify-center items-center">
        <div style={{width:'90px', height:'90px',borderRadius:'50%'}} className="border mb-5 flex justify-center items-center">
          <FaUser className='text-3xl'/>
        </div>
        <h2 className='text-2xl'>{insideRegister?"Register":"Login"}</h2>
        <form className="my-5 w-full px-3 ">
          {/* user name */}
          {
            insideRegister&& //true
           <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} className='text-center py-1 rounded mb-5 bg-white/50 placeholder-black w-full' type="text" placeholder='Username' />
          }
          {/* email */}
          <input value={userDetails.email} onChange={(e)=>setUserDetails({...userDetails,email:e.target.value})} className='text-center py-1 rounded mb-5 bg-white/50 placeholder-black w-full' type="text" placeholder='Email ID' />
          {/* password */}
          <div className='flex items-center'>
          <input value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} className='text-center py-1 rounded bg-white/50 placeholder-black w-full' type={viewPassword?"text":"password"} placeholder='Password' />
          {
            viewPassword?
          <FaEyeSlash onClick={()=>setViewPassword(!viewPassword)} className='text-gray-50'style={{marginLeft:'-40px'}}/>
            :
            <FaEye onClick={()=>setViewPassword(!viewPassword)} className='text-gray-50'style={{marginLeft:'-40px'}}/>
          
          }
          </div>
          {/* forgot password */}
          {
            !insideRegister&&
            <div className="flex justify-between mt-3">
              <p className="text-xs text-orange-200">*Never share your password with others</p>
              <button className="text-xs underline">Forgot password</button>
            </div>
          }
          {/* login/register button */}
          {
            insideRegister?
            <button onClick={handleRegister} type='button' className='bg-blue-600 p-2 mt-4 w-full rounded'>Registers</button>
            :
            <button onClick={handleLogin} type='button' className='bg-green-600 p-2 mt-4 w-full rounded'>login</button>
          }
        </form>
        {/* google authentication */}
        {
          insideRegister?
          <p style={{marginTop:'-10px'}} className="text-blue-800">Alredy a user? <Link to={'/login'} className='underline ms-5 '>Login</Link></p>
          :
          <p style={{marginTop:'-10px'}} className="text-blue-800">Are you a new user? <Link to={'/register'} className='underline ms-5'>Register</Link></p>

        }
        </div>
    </div>
    <ToastContainer position="top-center" autoClose={2000} theme="colored"/>
    </div>
  )
}

export default Auth