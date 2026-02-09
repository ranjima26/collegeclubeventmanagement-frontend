import React from 'react'
import { FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { LuFacebook } from 'react-icons/lu'
import { Link } from 'react-router-dom'

function ClubLeaderFooter() {
  return (
    <>
    
    <footer className="bg-emerald-600 text-white py-8 px-4 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Branding */}
        <div>
          <h2 className="text-xl font-bold mb-2">CampusConnect</h2>
          <p className="text-sm">
            A vibrant portal for college clubs and events.Built with React and TailwindCss
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-bold mb-2">Explore</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/view-clubdetails" className="hover:underline">Club Details</Link></li>
                      <li><Link to="/view-clubmembers" className="hover:underline">Club Members</Link></li>
            <li><Link to="/view-event" className="hover:underline">Events</Link></li>
            <li><Link to="/view-announcement" className="hover:underline">Announcements</Link></li>
            <li><Link to="/event-suggestion" className="hover:underline">Add Event</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-lg font-bold mb-2">Connect</h3>
          <p className="text-sm mb-2">campusconnectcollege@gmail.com</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-yellow-300"><FaInstagram className="text-xl" /></a>
            <a href="#" className="hover:text-yellow-300"><FaXTwitter className="text-xl" /></a>
            <a href="#" className="hover:text-yellow-300"><LuFacebook className="text-xl" /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 text-center text-sm text-gray-200 border-t border-gray-400 pt-4">
        <p>Copyright © 2025 All rights reserved | This website is made with &#9829; by Ranjima R</p>

      </div>
    </footer>
    
    </>
  )
}

export default ClubLeaderFooter