import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { CiSearch } from 'react-icons/ci'
import { IoFunnel } from 'react-icons/io5'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function Viewcolor() {

  const [viewcolor, setviewcolor] = useState([])
  console.log(viewcolor)
  useEffect(() => {


    let viewColor = (e) => {
      axios.get(`http://localhost:8000/admin/color/view`)
        .then((res) => res.data)
        .then((finalres) => {
          setviewcolor(finalres.colorres)
        })
    }
    viewColor()
  }, [])

  let Deletedata = (delid) => {

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {


      if (result.isConfirmed) {
        axios.delete(`http://localhost:8000/admin/color/delete/${delid}`)
          .then((res) => res.data)
          .then((finalres) => {
            toast.success(finalres._massage)
          })

        Swal.fire({
          title: "Deleted!",
          text: "Your Enqurydata has been deleted.",
          icon: "success"
        });
      }
    });




  }

  return (
    <>
      <div className=' w-5xl mx-auto '>
        <h2 className='ps-3 py-2'>Home/Viewcolor</h2>
        <div className='py-2 px-8 flex justify-between p'>
          <button className='px-5 bg-violet-300 rounded py-2 text-shadow-white '>
            <input type="checkbox" />
            All Select
          </button>
          <div className='border rounded flex items-center px-2 text-[20px] '><input className='py-2 outline-none px-3' type="Search" /> <CiSearch className='hover:cursor-pointer' /></div>
          <div className='px-4 flex gap-4'>
            <button className='hover:cursor-pointer px-5 bg-violet-300 rounded py-2 text-shadow-white  flex items-center gap-2'> <IoFunnel /> Filter</button>
            <button className='px-5 hover:cursor-pointer bg-green-300 rounded py-2 text-shadow-white '> Active </button>
          </div>
        </div>

        <div className='shadow p-2 w-5xl mx-auto bg-neutral-100'>


          <div className='shadow-xs shadow-violet-600 '> <h2 className='shadow-violet-900 text-2xl font-bold px-3 py-1 text-neutral-600'>View Color</h2>  </div>

          <div>

            <table className="w-full border border-gray-300">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border py-2"><input type="checkbox" name="" id="" /></th>
                  <th className="border p-2">S.No</th>
                  <th className="border p-2">Color Name</th>
                  <th className="border p-2">Color Code</th>
                  <th className="border p-2">Order</th>
                  <th className="border p-2">  Status</th>
                  <th className="border p-2">  Delete</th>
                </tr>
              </thead>

              <tbody>
                {viewcolor.map((item, i) => (
                  <tr className="text-center">
                    <td className="border py-2"><input type="checkbox" name="" id="" /></td>
                    <td className="border p-2"> {i + 1} </td>
                    <td className="border p-2">  {item._ColorName} </td>
                    <td className="border p-2"> {item._ColorCode}</td>

                    <td className="border p-2">{item._ColorOrder} </td>
                    <td className="border p-2"><button className='bg-violet-500 px-2 py-1 rounded-xl text-white' > Active </button></td>
                    <td className="border p-2"><button className='bg-red-500 px-2 py-1 rounded-xl text-white' onClick={() => Deletedata(item._id)} > Delate </button></td>
                  </tr>
                ))}


              </tbody>
            </table>

          </div>

        </div>
      </div>
    </>
  )
}
