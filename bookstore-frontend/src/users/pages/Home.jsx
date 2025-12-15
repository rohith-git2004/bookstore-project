import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
    <Header/>
    <div>
      {/* landing part(search in center) */}
      <div style={{height:'595px'}} className='flex flex-col justify-center items-center bg-[url("https://images.theconversation.com/files/45159/original/rptgtpxd-1396254731.jpg?ixlib=rb-4.1.0&q=30&auto=format&w=600&h=400&fit=crop&dpr=2")] bg-cover bg-center text-white'>
      <div style={{height:'595px' ,backgroundColor:'rgba(0,0,0,0.5)'}} className='w-full flex flex-col justify-center items-center '>
        <h1 className="text-5xl fon-bold mb-2">Wonderful Gifts</h1>
        <p>Gift your family and friends a book</p>
        {/* search */}
        <div className="mt-9 flex items-center">
          <input type="text" className="bg-white rounded-3xl text-black w-100 placeholder-gray-500 p-2 text-center" placeholder='Search Books Here' />
          <FaSearch className='text-gray-500' style={{marginLeft:'-40px'}} />
        </div>
      </div>
      </div>
      {/* new arrival */}
      <section className='md:px-40 p-s mt-10 mb-5 flex flex-col justify-center items-center'>
        <h1 className="text-3xl font-bold">NEW ARRIVALS</h1>
        <h2 className="text-2xl">Explore Our Latest Collection</h2>
        {/* book row and col */}
        <div className="md:grid grid-cols-4 w-full mt-10">
          {/* duplicate book crd div */}
          <div className="shadow rounded p-3 mx-4 mb-5 md:mb-0">
            <img className='mx-auto' width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <h4>$ price</h4>
            </div>
          </div>
          <div className="shadow rounded p-3 mx-4">
            <img width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <h4>$ price</h4>
            </div>
          </div>
          <div className="shadow rounded p-3 mx-4">
            <img width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <h4>$ price</h4>
            </div>
          </div>
          <div className="shadow rounded p-3 mx-4">
            <img width={'300px'} height={'300px'} src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
            <div className="flex justify-center items-center mt-4 flex-col">
              <h3 className="text-blue-600 font-bold text-lg">Author</h3>
              <h4 className='text-lg'>Title</h4>
              <h4>$ price</h4>
            </div>
          </div>
        </div>
        {/* all books */}
          <div className='text-center mt-10'>
            <Link to={'/books'} className='p-2 bg-black text-white rounded'>Explore More</Link>
          </div>        
      </section>
      {/* author */}
      <section className='md:px-40 p-5 my-5 md:grid grid-cols-2 items-center gap-10'>
        {/* auther content */}
        <div className="text-center">
         <h1 className="text-2xl font-bold">FEATURED AUTHER</h1>
         <h2 className="text-xl">Captivates with every word</h2>
         <p className='text-justify mt-8'>The founder of this online bookstore and a lifelong lover of stories. My passion for reading inspired me to create a space where readers can easily explore books that spark curiosity, imagination, and learning. I believe a good book has the power to change perspectives, inspire new ideas, and offer comfort when needed.</p>

        <p className='text-justify mt-3'>This website brings together carefully selected titles from various genres to help readers find meaningful and enjoyable reads without the hassle. Every book featured here is chosen with care and intention. Thank you for visiting—I hope you discover books that stay with you long after the last page.</p>
        </div>
        {/* auther image */}
        <div className='p-5 flex justify-center items-center'>
          <img className='w-100' src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="" />
          </div>
      </section>
      {/* testimony */}
      <section className='md:px-40 p-s mt-10 mb-5 flex flex-col justify-center items-center'>
        <h1 className="text-3xl font-bold">TESTMONIALS</h1>
        <h2 className="text-2xl">See What Other Are Saying</h2> 
        <div className="my-5 flex flex-col justify-center items-center">
          {/* user image */}
          <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/short/linkedin-profile-picture-maker/dummy_image/thumb/001.webp" alt="" />
          {/* feedback */}
          <p>Lucas Alexander</p>
          <p className='text-justify mt-4 px-10 md:px-0'> <span className='font-bold me-2'>"Seamless Shopping Experience"</span> "This bookstore website offers a clean layout, fast loading, and a wide variety of books across genres. The search and filter options are extremely helpful. Overall, a pleasant and reliable shopping experience.The website layout is clear and user-friendly. Everything is easy to find, making the whole shopping experience smooth. I’ll definitely visit again!"</p>
          </div>    
      </section>
    </div>
    <Footer/>
    </>
  )
}

export default Home