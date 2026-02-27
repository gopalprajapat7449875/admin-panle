import React, { useEffect } from 'react'
import $ from "jquery";
export default function Addproduct() {

  useEffect(() => {
    $(".hello").dropify({

      messages: {
        'default': 'file here or click',

      }
    });
  }, []);
  return (
    <>
      <div className=' w-6xl mx-auto '>
        <h2 className='ps-3 py-2'>Home/Product/Addproduct</h2>

        <div className='shadow p-2  w-6xl  mx-auto bg-neutral-100'>
          <div className='shadow-xs shadow-violet-600 '> <h2 className='shadow-violet-900 text-2xl font-bold px-3 py-1 text-neutral-600'>Add New product</h2>  </div>
          <div className='grid grid-cols-3'>



            <div className='col-span-1  pe-5   my-5'>
              <div>
                <input
                  type="file"
                  className="hello "
                  data-height="300"
                  data-allowed-file-extensions="jpg png jpeg"


                />

              </div>

            </div>
            <div className='col-span-2'>
              <form action="submit">

                <div className='flex gap-5'>

                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>

                    <label htmlFor="Name" >Parent Catagory Name </label>
                    <select type="text" placeholder='Enter Catagory Name ' className='w-[300px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' >
                      <option value="">Select Parent Catagory</option>
                      <option value="Men Shirt">Men Shirt</option>
                      <option value="Women Top">Women Top</option>
                    </select>
                  </div>
                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                    <label htmlFor="Name" >Sub Catagory Name </label>
                    <select type="text" placeholder='Enter Sub Catagory Name ' className='w-[300px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' >
                      <option value="">Select Parent Catagory</option>
                      <option value="Men Shirt">Men Shirt</option>
                      <option value="Women Top">Women Top</option>
                    </select>
                  </div>
                </div>

                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Product Name </label>
                  <input type="text" placeholder='Enter Product Name ' className='w-[640px] px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Product Id </label>
                  <input type="text" placeholder='Enter Produc Id ' className='w-[640px] px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>

                <div className='flex gap-5'>

                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>

                    <label htmlFor="Name" >Material </label>
                    <select type="text" className='w-[300px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' >
                      <option value="">Select Material</option>
                      <option value="Men Shirt">Men Shirt</option>
                      <option value="Women Top">Women Top</option>
                    </select>
                  </div>
                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                    <label htmlFor="Name" > Color </label>
                    <select type="text" className='w-[300px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' >
                      <option value="">Select Color</option>
                      <option value="Men Shirt">Men Shirt</option>
                      <option value="Women Top">Women Top</option>
                    </select>
                  </div>
                </div>

                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Catagory  order </label>
                  <input type="number" placeholder='Enter order ' className='w-[640px]  px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>

                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Short Discrition </label>
                  <textarea type="text" className='w-[640px]  px-2 py-2 border border-violet-300 bg-white outline-none rounded' ></textarea>
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Discrition </label>
                  <textarea type="text" className='w-[640px]  px-2 py-2 border border-violet-300 bg-white outline-none rounded' ></textarea>
                </div>
                <div className='flex gap-11'>

                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>

                    <label htmlFor="Name" >Original price </label>
                    <input type="number" className='w-[170px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' />


                  </div>
                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                    <label htmlFor="Name" >Discount price</label>
                    <input type="number" className='w-[170px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' />


                  </div>
                  <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                    <label htmlFor="Name" > Sell price </label>
                    <input type="number" className='w-[170px] px-2 py-2 border border-violet-300 bg-white outline-none rounded  text-neutral-500' />


                  </div>
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Meta Tital </label>
                  <input type="text" placeholder='Meta Tital ' className='w-[640px] px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" >Meta Discrition </label>
                  <input type="text" placeholder='Meta Discrition  ' className='w-[640px] px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Meta Slug </label>
                  <input type="text" placeholder='Meta Slug ' className='w-[640px] px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>



                <button className='font-bold py-2 px-6 rounded bg-neutral-500 text-white mx-2 my-2 hover:bg-neutral-600 cursor-pointer'>Add</button>
              </form>
            </div>

          </div>
        </div >

      </div >
    </>

  )
}
