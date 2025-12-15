import React from 'react'

function Purchase() {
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
                        {/* purchase */}
                        <img width={'160px'} height={'160px'} src="https://static.vecteezy.com/system/resources/thumbnails/023/629/698/small/web-button-icon-purchase-button-free-png.png" alt="" />
                       
                    </div>
                </div>
                <div className='px-4 mt-4 md:mt-0'>
                    <img className='w-full' src="https://evrycart.com/cdn/shop/files/81uBUxgLS1L_2048x2048.jpg?v=1713208878" alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Purchase