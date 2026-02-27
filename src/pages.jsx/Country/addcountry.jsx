import React from 'react'

export default function Addcountry() {
  return (
    <>
      <div className=' w-5xl mx-auto h-[84%]'>
        <h2 className='ps-3 py-2'>Home/Faq/AddFaq</h2>

        <div className='shadow p-2 w-5xl mx-auto bg-neutral-100'>
          <div className='shadow-xs shadow-violet-600 '> <h2 className='shadow-violet-900 text-2xl font-bold px-3 py-1 text-neutral-600'>Add New Faq</h2>  </div>
          <div className=''>


            <form action="submit">
              <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                <label htmlFor="Name" > Country Name </label>
                <select  type="text" className='w-xl px-2 py-2 border border-violet-300 text-neutral-500 bg-white outline-none rounded' >
                  <option value="Select Country">Select Country</option>
                  <option value="Indea">Indea</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="US">US</option>
                  <option value="America">America</option>
                </select>
              </div>
              <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                <label htmlFor="Name" > Country Code </label>
                <input type="text" placeholder='Enter Code' className='w-xl px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
              </div>

              <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                <label htmlFor="Name" >  order </label>
                <input type="number" placeholder='Enter order ' className='w-xl px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
              </div>

              <div className='px-2 py-3 font-bold'>
                <input type="radio" name='status' /> Active
                <input className='ml-3' type="radio" name='status' /> Inactive
              </div>

              <button className='font-bold py-2 px-6 rounded bg-neutral-500 text-white mx-2 my-2 hover:bg-neutral-600 cursor-pointer'>Add</button>
            </form>

          </div>
        </div>

      </div>
    </>
  )
}
