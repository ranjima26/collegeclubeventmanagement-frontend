import React, { useEffect, useState } from 'react'
import { FaHome } from 'react-icons/fa'
import { MdEmojiEvents, MdGroups2 } from 'react-icons/md'
import { Link } from 'react-router-dom'

function AdminSidebar() {
     const [adminName,setAdminName]= useState("")

     useEffect(()=>{
        setAdminName(JSON.parse(sessionStorage.getItem("existingUser")).username)
   
    },[])
    return (
        <>
            <div className='bg-yellow-200 w-64 md:min-h-screen flex items-center flex-col'>
                <div className='my-10'>
                    <img src="https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg" alt="profile img" style={{ width: '170px', height: '170px', borderRadius: '50%' }} />

                </div>
                <h1 className='text-2xl mb-10'>{adminName}</h1>
                <div className='mb-10'>
                    <div className='mb-4 flex'>
                        <input type="radio" id='home' readOnly />
                        <Link to={"/admin-home"}><label htmlFor="home" className='flex ms-3'><FaHome className='mt-1 me-1' />Home</label></Link>
                    </div>
                    <div className="mb-4 flex">
                    <input type="radio" id="clubs" readOnly />
                    <Link to="/view-clubs">
                        <label htmlFor="clubs" className="flex ms-3">
                            <MdEmojiEvents className='mt-1 me-1' /> Clubs
                        </label>
                    </Link>
                </div>
                <div className="mb-4 flex">
                    {/* <input type="radio" id="admin settings" readOnly />
                    <Link to={"/admin-settings"}>
                        <label htmlFor="clubMembers" className="flex ms-3">
                            <MdGroups2 className='mt-1 me-1' /> Admin Settings
                        </label>
                    </Link> */}
                </div>

                </div>
                
                

            </div>
        </>
    )
}

export default AdminSidebar