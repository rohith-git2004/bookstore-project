import React from 'react'

function BookStatus() {
  return (
    <div className='p-10 my-20 mx-5 shadow rounded'>
        {/* book div duplicate */}
        <div className="bg-gray-200 p-5 rounded">
            <div className="md:grid grid-cols-[3fr_1fr]">
                <div>
                    <h2 className=" text-2xl">Title</h2>
                    <h3 className=" text-xl">Auther</h3>
                    <h4 className="text-lg text-red-500">$ 400</h4>
                    <p className="text-justify">Abstract</p>
                    <div className="flex mt-5">
                        {/* pennding */}
                        <img width={'140px'} height={'130px'} src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="" />
                        {/* aproved */}
                        <img width={'110px'} height={'100px'} src="https://pngimg.com/d/approved_PNG13.png" alt="" />
                        {/* sold */}
                        <img width={'120px'} height={'100px'} src="https://www.pngmart.com/files/7/Sold-PNG-Free-Download.png" alt="" />
                    </div>
                </div>
                <div className='px-4 mt-4 md:mt-0'>
                    <img className='w-full' src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
                    <div className='flex justify-end'><button className='bg-red-600 p-2 text-white rounded mt-5 '>DELETE</button></div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookStatus