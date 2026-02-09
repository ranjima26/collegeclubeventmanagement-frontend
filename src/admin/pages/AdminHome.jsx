import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaBook } from 'react-icons/fa6'
import { MdEventAvailable } from 'react-icons/md'
import { FaUserFriends } from 'react-icons/fa'
import { getAllClubAPI, getAllEventAPI, getAllMembersCountAPI } from '../../services/allAPI'

function AdminHome() {

  const [totalClubs, setTotalClubs] = useState(0) //here usestae is initial value 0 because im storing number
  const [totalMembers, setTotalMembers] = useState(0)
  const [token, setToken] = useState("")
  const [totalEvent ,setTotalEvent]= useState(0)

  // Loading token from sessionstorage token exisist storing in storedtoken
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token")
    if (storedToken) {
      setToken(storedToken)
    }
  }, [])

  // getting club count
  const clubDisplay = async () => {
    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await getAllClubAPI(reqHeader)
      console.log(result)

      if (result.status === 200) {
        setTotalClubs(result.data.length) //storing number of club into settotalclub
      }

    } catch (error) {
      console.log(error)
    }
  }

  //getting members count
  const membersDisplay = async () => {
    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await getAllMembersCountAPI(reqHeader)
      console.log(result)

      if (result.status == 200) {
        setTotalMembers(result.data.length)
      }

    } catch (error) {
      console.log(error)
    }
  }

  //getting event count

const eventDisplay = async () => {
    try {

      const result = await getAllEventAPI()
      console.log(result)

      if (result.status == 200) {
       setTotalEvent(result.data.length)
      }

    } catch (error) {
      console.log(error)
    }
  }
 
  useEffect(() => {
    if (token) {
      clubDisplay()
      membersDisplay()
      eventDisplay()
    }
  }, [token])

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>

        <div className='p-4'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 text-white'>

            {/* Total Clubs */}
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_4fr] bg-blue-400 rounded shadow p-4'>
                <div className='flex justify-center items-center'>
                  <FaBook className='text-3xl text-gray-200' />
                </div>
                <div>
                  <h1>Total Clubs <span className='text-xl'>: {totalClubs}</span></h1>
                </div>
              </div>
            </div>

            {/* Total Members */}
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_5fr] bg-green-400 rounded shadow p-4'>
                <div className='flex justify-center items-center'>
                  <FaUserFriends className='text-3xl text-gray-200' />
                </div>
                <div>
                  <h1>Total Members <span className='text-xl'>:{totalMembers}</span></h1>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_4fr] bg-purple-400 rounded shadow p-4'>
                <div className='flex justify-center items-center'>
                  <MdEventAvailable className='text-3xl text-gray-200' />
                </div>
                <div>
                  <h1>Upcoming Events <span className='text-xl'>{totalEvent}</span></h1>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  )
}

export default AdminHome