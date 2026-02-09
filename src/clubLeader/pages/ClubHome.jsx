import React from 'react'
import ClubLeaderHeader from '../components/ClubLeaderHeader'
import ClubLeaderFooter from '../components/ClubLeaderFooter'
import { Link } from 'react-router-dom'

function ClubHome() {
  return (
    <>
    <ClubLeaderHeader/>
     <div style={{ height: '700px' }} className='flex flex-col justify-center items-center bg-[url(https://i0.wp.com/hbculifestyle.com/wp-content/uploads/2025/09/Largest-HBCU-2025-Featured-Image.png?fit=960%2C624&ssl=1)] bg-cover bg-no-repeat  '>
        <div className='w-full flex flex-col justify-center items-center' style={{ height: '700px', backgroundColor: 'rgba(0, 0, 0, 0.16)' }}>
          <h1 className='text-5xl font-bold text-gray-100'>Clubs That Connect, Events That Inspire</h1>
          <p className='font-semibold text-2xl text-yellow-100'>One platform for every campus moment</p>

        </div>

      </div>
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
       {/* expolre clubs and events */}
      <section className="bg-white bg-opacity-90 backdrop-blur-sm px-6 py-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-yellow-800 mb-4">Explore Clubs & Events</h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
            Discover vibrant student clubs and exciting campus events. From tech fests to cultural nights, CampusConnect brings everything together in one place. Dive into the details and find your next passion!
          </p>
          <Link to={"/view-club"}>
            <button className="bg-yellow-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-yellow-800 transition">
              View Club
            </button>
          </Link>
        </div>
      </section>
    <ClubLeaderFooter/>
    </>
  )
}

export default ClubHome