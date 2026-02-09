
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './common/pages/LandingPage'
import Auth from './common/pages/Auth'
import Pnf from './common/pages/Pnf'
import ViewAnnouncement from './user/pages/ViewAnnouncement'
import ViewDetails from './user/pages/ViewDetails'
import ViewEvent from './user/pages/ViewEvent'
import AdminHome from './admin/pages/AdminHome'
import ViewClubs from './admin/pages/ViewClubs'
import ViewMembers from './admin/pages/ViewMembers'
import AnnouncementGenerator from './clubLeader/pages/AnnouncementGenerator'
import EventGeneratorPage from './clubLeader/pages/EventGeneratorPage'


import ViewClub from './clubLeader/pages/ViewClub'
import ViewClubMembers from './clubLeader/pages/ViewClubMembers'
import { useContext, useEffect, useState } from 'react'
import Preloader from './common/pages/Preloader'
import ClubHome from './clubLeader/pages/ClubHome'
import { ToastContainer } from 'react-toastify'
import Userparticipation from './clubLeader/pages/Userparticipation'
import { userAuthContext } from './context/AuthContext'









function App() {

  const [loader, setLoader] = useState(true)
  const { role } = useContext(userAuthContext)


  useEffect(() => {
    setTimeout(() => {
      setLoader(false)

    }, 5000);
  }, [])


  return (
    <>
      <Routes>
        <Route path='/' element={loader ? <Preloader /> : <LandingPage />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        {/* users */}
        {role == "user" &&
          <>

            <Route path='/view-announcement' element={<ViewAnnouncement />} />
            <Route path='/club/:id' element={<ViewDetails />} />
            <Route path='/view-event' element={<ViewEvent />} />
            <Route path='/clubs/members/:id' element={<ViewMembers role="user" />} />

          </>}

        {/* admin */}
        {role == "admin" &&

          <>
            <Route path='/admin-home' element={<AdminHome />} />
            <Route path='/view-clubs' element={<ViewClubs />} />
            <Route path='/admin/clubs/members/:id' element={<ViewMembers role="admin" />} />


          </>}

        {/* club leader */}
        {role == "clubLeader" &&
          <>
            <Route path='/club-home' element={<ClubHome />} />
            <Route path='/announcement-generator' element={<AnnouncementGenerator />} />
            <Route path='/event-generator' element={<EventGeneratorPage />} />
            <Route path='/view-club' element={<ViewClub />} />
            <Route path='/view-clubmembers/:clubId' element={<ViewClubMembers />} />
            <Route path='/user-participation' element={<Userparticipation />} />

          </>}
        <Route path='*' element={<Pnf />} />




      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        theme="colored"


      />
    </>
  )
}

export default App
