import axios from 'axios'
import React, { useState } from 'react'
import { SketchPicker } from 'react-color'
import { CiSearch } from 'react-icons/ci'
import { IoFunnel } from 'react-icons/io5'
import { toast, ToastContainer } from 'react-toastify'

export default function Addcolor() {
  const [color, setColor] = useState("")

  let AddColor = (e) => {
    e.preventDefault()
    let obj = {
      _ColorName: e.target._ColorName.value,
      _ColorCode: e.target._ColorCode.value,
      _ColorOrder: e.target._ColorOrder.value
    }
    axios.post(`http://localhost:8000/admin/color/create`, obj)
      .then((res) => res.data)
      .then((finalres) => {
        toast.success(finalres._Message)
        e.target.reset()
      })
  }
  

  return (
    <>
      <ToastContainer />
      <div className=' w-5xl mx-auto h-140'>
        <h2 className='ps-3 py-2'>Home/Addcolor</h2>

        <div className='shadow p-2 w-5xl mx-auto bg-neutral-100'>
          <div className='shadow-xs shadow-violet-600 '> <h2 className='shadow-violet-900 text-2xl font-bold px-3 py-1 text-neutral-600'>Add New Color</h2>  </div>
          <div className='grid grid-cols-3'>
            <div className='col-span-1 p-5'>
              <SketchPicker

                color={color}
                onChange={(e) => setColor(e.hex)} />
            </div>
            <div className='span-cols-2'>
              <form action="submit" onSubmit={AddColor}>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Color Name</label>
                  <input type="text" placeholder='Enter Color name ' name='_ColorName' className='w-xl px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Color Hexa Code</label>
                  <input type="text" placeholder='Select Color code ' name='_ColorCode' defaultValue={color} className='w-xl px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <div className='flex flex-col mx-2 my-4 gap-2 text-[18px ] font-bold'>
                  <label htmlFor="Name" > Color order </label>
                  <input type="number" placeholder='Enter order ' name='_ColorOrder' className='w-xl px-2 py-2 border border-violet-300 bg-white outline-none rounded' />
                </div>
                <button className='font-bold py-2 px-6 rounded bg-neutral-500 text-white mx-2 my-2 hover:bg-neutral-600 cursor-pointer'>Add</button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
