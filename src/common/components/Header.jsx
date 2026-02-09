import { Button } from '@mui/material'
import React, { useContext, useEffect, useState } from 'react'
import { FaArrowRightFromBracket, FaInstagram, FaPowerOff, FaXTwitter } from 'react-icons/fa6'
import { LuFacebook } from 'react-icons/lu'
import { TiThMenu } from 'react-icons/ti'
import { Link, useNavigate } from 'react-router-dom'
import { userAuthContext } from '../../context/AuthContext'
import { toast } from 'react-toastify'

function Header() {

  const [listShows, setListShows] = useState(false)
  const [token, setToken] = useState("")
  const [username, setUsername] = useState("")
  const { setAuthorizedUser } = useContext(userAuthContext)


  const navigate = useNavigate()
  //logout
  const handleLogOut = () => {
    sessionStorage.clear()
    toast.success("Logout Successfull!!")
    setAuthorizedUser(false)
    navigate("/")
  }



  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if (sessionStorage.getItem("existingUser")) {
      const name = JSON.parse(sessionStorage.getItem("existingUser"))
      setUsername(name.username)
    }
  }, [])
  return (
    <>
      <div className='grid grid-cols-3 p-3 bg-emerald-500'>
        {/* logo */}
        <div className='flex items-center '>
          <Link to={"/"}>
            <img width={"70px"} height={"70px"} src="https://png.pngtree.com/png-clipart/20220926/original/pngtree-cartoon-education-building-exterior-of-college-school-or-university-png-image_8632637.png" alt="" />

          </Link>
          <h1 className='  font-bold text-2xl ms-2 md:hidden'>CAMPUSCONNECT</h1>
        </div>
        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className=' text-gray-700 text-3xl font-bold'>COLLEGE CLUB PORTAL</h1>
        </div>
        {/* login */}
        <div className='md:flex justify-end items-center hidden gap-2'>
          <div className=' w-10 h-10 rounded-full bg-gray-200  flex items-center justify-center  border border-gray-300 hover:border-yellow-600 hover:shadow-lg transition-shadow duration-300'>
            <FaXTwitter className=' text-xl ' />
          </div>
          <div className=' w-10 h-10 rounded-full bg-gray-200  flex items-center justify-center  border border-gray-300 hover:border-yellow-600 hover:shadow-lg transition-shadow duration-300'>

            <FaInstagram className='text-xl' />
          </div>
          <div className=' w-10 h-10 rounded-full bg-gray-200  flex items-center justify-center  border border-gray-300 hover:border-yellow-600 hover:shadow-lg transition-shadow duration-300'>
            <LuFacebook className='text-xl' />
          </div>
          {/* login button */}
          {token ? (

            <Button

              onClick={handleLogOut}
              variant="outlined"
              sx={{
                bgcolor: '#eeeaeaff',
                color: '#2f2d2dff',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                borderRadius: '10px'
              }}
            >
              Logout
              <FaPowerOff className='text-gray-700 ms-2' />
            </Button>

          ) : (
            <Link to={"/login"}>
              <Button
                variant="outlined"
                sx={{
                  bgcolor: '#eeeaeaff',
                  color: '#2f2d2dff',
                  display: 'flex',
                  alignItems: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  borderRadius: '10px'
                }}
              >
                Login
                <FaArrowRightFromBracket className='text-gray-700 ms-2' />
              </Button>
            </Link>
          )}
        </div>

        {/* home design navbar is hidden when we open in small screen */}



      </div>
      {/* Navigation Bar */}
      <nav className="w-full bg-yellow-100 text-gray-700 px-4 py-2">
        {/* Mobile View: Menu + Login */}
        <div className="flex justify-between items-center md:hidden">
          <button onClick={() => setListShows(!listShows)}>
            <TiThMenu className="text-2xl" />
          </button>

          {token ? (<Button
            onClick={handleLogOut}
            variant="outlined"

            sx={{
              bgcolor: '#eeeaeaff',
              color: '#2f2d2dff',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
              borderRadius: '10px'
            }}
          >
            Logout
            <FaPowerOff className="text-gray-700 ms-2" />
          </Button>)
            : (<Link to="/login">
              <Button
                variant="outlined"
                sx={{
                  bgcolor: '#eeeaeaff',
                  color: '#2f2d2dff',
                  display: 'flex',
                  alignItems: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  borderRadius: '10px'
                }}
              >
                Login
                <FaArrowRightFromBracket className="text-gray-700 ms-2" />
              </Button>
            </Link>)


          }
        </div>

        {/* Desktop View: Navigation Links */}
        <ul className={listShows ? 'flex flex-col space-y-2 mt-2' : "hidden md:flex justify-center items-center space-x-8 mt-2"}>
          <li>
            <Link to={"/"} className="hover:text-emerald-600 font-medium transition-colors duration-200">Home</Link>
          </li>
          <li>
            <Link to={"/club/:id"} className="hover:text-emerald-600 font-medium transition-colors duration-200">Culb Details</Link>
          </li>
          <li>
            <Link to={""} className="hover:text-emerald-600 font-medium transition-colors duration-200">Club Members</Link>
          </li>
          <li>
            <Link to={"/view-event"} className="hover:text-emerald-600 font-medium transition-colors duration-200">Events</Link>
          </li>
          <li>
            <Link to={"/view-announcement"} className="hover:text-emerald-600 font-medium transition-colors duration-200">Announcements</Link>
          </li>

        </ul>
      </nav>



    </>
  )
}

export default Header