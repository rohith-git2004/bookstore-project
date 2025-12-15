import React from 'react'

function SellBook() {
  return (
    <>
    <div className="p-10 my-20 mx-5 bg-gray-200">
        <h1 className="text-center text-3xl font-bold">Book Details</h1>
            <div className="md:grid grid-cols-2 mt-10 w-full">
                <div className="px-3">
                        <input type="text" placeholder='Book Title' className="p-2 mb-4 bg-white w-full rounded" />
                        <input type="text" placeholder='Auther' className="p-2 mb-4 bg-white w-full rounded" />
                        <input type="text" placeholder='No. of Pages' className="p-2 mb-4 bg-white w-full rounded" />
                        <input type="text" placeholder='Image URL' className="p-2 mb-4 bg-white w-full rounded" />
                        <input type="text" placeholder='Price' className="p-2 mb-4 bg-white w-full rounded" />
                        <input type="text" placeholder='Discount Price' className="p-2 mb-4 bg-white w-full rounded" />
                        <textarea type='text' rows={5} placeholder='Abstract' className="p-2 mb-4 bg-white w-full rounded" />
                </div>
                <div className="px-3">
                    <input type="text" placeholder='Publisher' className="p-2 mb-4 bg-white w-full rounded" />
                    <input type="text" placeholder='Language' className="p-2 mb-4 bg-white w-full rounded" />
                    <input type="text" placeholder='ISBN' className="p-2 mb-4 bg-white w-full rounded" />
                    <input type="text" placeholder='Category' className="p-2 mb-4 bg-white w-full rounded" />
                    <div className='mb-3 flex justify-center items-center mt-10'>
                        <label htmlFor="uploadImg">
                            <input type="file" id='uploadImg' hidden />
                            <img width={'180px'} src="https://www.freeiconspng.com/uploads/upload-icon-15.png" alt="" />
                            <p className='flex justify-center items-center text-2xl font-bold text-black/70'>Upload</p>
                        </label>
                    </div>
                </div>
            </div>
            <div className="flex justify-end items-center gap-3 text-white">
                    <button className='bg-blue-500 px-2 py-1 rounded  hover:bg-white hover:text-gray-400'>RESET</button>
                    <button className='bg-green-500 px-2 py-1 rounded hover:bg-white hover:text-gray-400'>SUBMIT</button>
                </div>
    </div>
    </>
   
  )
}

export default SellBook