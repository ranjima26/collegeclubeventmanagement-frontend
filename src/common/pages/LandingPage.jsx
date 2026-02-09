import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
function LandingPage() {
  return (
    <>
      <Header />
      {/* landing page */}
      <div style={{ height: '700px' }} className='flex flex-col justify-center items-center bg-[url(https://i0.wp.com/hbculifestyle.com/wp-content/uploads/2025/09/Largest-HBCU-2025-Featured-Image.png?fit=960%2C624&ssl=1)] bg-cover bg-no-repeat  '>
        <div className='w-full flex flex-col justify-center items-center' style={{ height: '700px', backgroundColor: 'rgba(0, 0, 0, 0.16)' }}>
          <h1 className='text-5xl font-bold text-gray-100'>Clubs That Connect, Events That Inspire</h1>
          <p className='font-semibold text-2xl text-yellow-100'>One platform for every campus moment</p>

        </div>

      </div>
      {/* about */}

      <section className="bg-white bg-opacity-90 backdrop-blur-sm px-6 py-12 text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-800 mb-6">Why CampusConnect?</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8">
            CampusConnect is your all-in-one solution for managing college clubs and events. Designed with students in mind, our platform simplifies the way you organize, promote, and participate in campus activities. Whether you're a club leader planning a tech fest or a student looking to join a dance workshop, CampusConnect brings everything under one roof.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-yellow-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">🎯 Purpose-Driven Platform</h3>
              <p className="text-gray-600">
                Built to empower student leaders and organizers, CampusConnect helps streamline event planning, club coordination, and member engagement with ease.
              </p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">📅 Smart Scheduling</h3>
              <p className="text-gray-600">
                Say goodbye to clashes and confusion. Our calendar system ensures smooth scheduling, reminders, and visibility for all upcoming events.
              </p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">🔐 Role-Based Access</h3>
              <p className="text-gray-600">
                Admins, club leaders, and students each get tailored access to features that match their roles — ensuring clarity and control.
              </p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-yellow-700 mb-2">🎓 Student-Centric Experience</h3>
              <p className="text-gray-600">
                Designed with students in mind, CampusConnect makes it easy to discover events, join clubs, and stay engaged — all from one intuitive dashboard.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-gray-700 text-sm md:text-base">
              CampusConnect empowers students to organize clubs, schedule events, and build vibrant campus communities.
              Whether you're a leader or a participant, everything you need is just a click away.
            </p>
          </div>
        </div>
      </section>
      {/* Key Features Section */}
      <section className="p-6 md:p-10 bg-yellow-50">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-yellow-800 mb-6">Key Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

          {/* Card: Club Management */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-yellow-700 mb-2">Club Management</h3>
            <p className="text-gray-600">
              Create, edit, and manage college clubs with ease. Assign leaders, track members, and organize activities.
            </p>
          </div>

          {/* Card: Event Scheduling */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-yellow-700 mb-2">Event Scheduling</h3>
            <p className="text-gray-600">
              Plan and publish events with smart calendars, reminders, and conflict-free scheduling across all clubs.
            </p>
          </div>

          {/* Card: Role-Based Access */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-yellow-700 mb-2">Role-Based Access</h3>
            <p className="text-gray-600">
              Admins, club leaders, and students get tailored access to features that match their roles — ensuring clarity and control.
            </p>
          </div>

        </div>
      </section>
      {/* expolre clubs and events */}
      <section className="bg-white bg-opacity-90 backdrop-blur-sm px-6 py-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-yellow-800 mb-4">Explore Clubs & Events</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
            Discover vibrant student clubs and exciting campus events. From tech fests to cultural nights, CampusConnect brings everything together in one place. Dive into the details and find your next passion!
          </p>
          <Link to="/club/:id">
            <button className="bg-yellow-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-yellow-800 transition">
              Explore Now
            </button>
          </Link>
        </div>
      </section>
      {/* testimonials */}
      <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
        <h4 className='text-yellow-800 mb-2 text-sm'>TESTIMONIALS</h4>
        <p className='font-medium text-xl text-yellow-900'> See What Students Say</p>
        <div className='md:grid grid-cols-3 w-full mt-5'>
          <div className='p-3'>
            <div className='shadow p-3 rounded-lg shadow-lg'>
              <div className='flex justify-center'>
                <img className='rounded-full w-48 h-48' width={"100%"} height={"300px"} src="https://img.freepik.com/free-photo/portrait-young-student-happy-be-back-university_23-2148586577.jpg?semt=ais_hybrid&w=740&q=80" alt="" />

              </div>
              <div className='text-center mt-3'>
                <p className='font-semibold text-xl text-gray-600'>Caroline Beckham </p>
                <p className='text-center sm:px-4 '>Cultural Club Cordinator</p>


              </div>
            </div>

          </div>

          <div className='p-3'>
            <div className='shadow p-3 rounded-lg shadow-lg'>
              <div className='flex justify-center'>
                <img className='rounded-full w-48 h-48' width={"100%"} height={"300px"} src="https://thumbs.dreamstime.com/b/college-boy-holding-books-blurred-students-park-portrait-standing-35784759.jpg" alt="" />

              </div>
              <div className='text-center mt-3'>
                <p className='font-semibold text-xl text-gray-600'>Eric </p>
                <p className='text-center sm:px-4'>Arts Club Cordinator</p>


              </div>
            </div>

          </div>

          <div className='p-3'>
            <div className='shadow p-3 rounded-lg shadow-lg'>
              <div className='flex justify-center'>
                <img className='rounded-full w-48 h-48' width={"100%"} height={"300px"} src="https://img.freepik.com/free-photo/college-students-different-ethnicities-cramming_23-2149891288.jpg?semt=ais_incoming&w=740&q=80" alt="" />

              </div>
              <div className='text-center mt-3'>
                <p className='font-semibold text-xl text-gray-600'>Jessy  </p>
                <p className='text-center sm:px-4'>Tech Club Cordinator</p>


              </div>
            </div>

          </div>
        </div>
      </section>





      <section className="bg-yellow-100 text-gray-600 p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to Join the Movement?</h2>
        <p className="mb-6">Register your club or explore upcoming events now.</p>
        <Link to="/register" className="bg-white text-yellow-800 px-6 py-2 rounded-full font-semibold hover:bg-yellow-800 hover:text-white transition">
          Get Started
        </Link>
      </section>
      <Footer />
    </>
  )
}

export default LandingPage