import { Button } from '@mui/material'
import React, { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { userAuthContext } from '../../context/AuthContext'
import { toast } from 'react-toastify'

function AdminHeader() {


    const { setAuthorizedUser } = useContext(userAuthContext)

    const navigate = useNavigate()
    //logout
    const handleLogOut = () => {
        sessionStorage.clear()
        toast.success("Logout Successfull!!")
        setAuthorizedUser(false)

        navigate("/")
    }
    return (

        <>
            <nav className="px-5 py-3 flex items-center bg-emerald-600">
                {/* logo */}
                <div className='flex items-center '>

                    <img width={"70px"} height={"70px"} src="https://png.pngtree.com/png-clipart/20220926/original/pngtree-cartoon-education-building-exterior-of-college-school-or-university-png-image_8632637.png" alt="" />

                    <h1 className='  font-bold text-2xl ms-4'>CAMPUSCONNECT</h1>
                </div>

                {/* login */}
                <div className='ms-auto'>

                    {/* login button */}

                    <Button onClick={handleLogOut} variant="outlined" sx={{ bgcolor: '#eeeaeaff', color: '#2f2d2dff', display: 'flex', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.3)', borderRadius: '10px' }} >Logout<FaPowerOff className='text-gray-700 ms-0' /></Button>


                </div>




            </nav>

        </>
    )
}

export default AdminHeader