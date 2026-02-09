import React, { useEffect, useState } from "react";
import Header from "../../common/components/Header";
import Footer from "../../common/components/Footer";
import { getAnnouncementAPI } from "../../services/allAPI";

function ViewAnnouncement() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchAnnouncements();
  }, []);


  //get announcement
  const fetchAnnouncements = async () => {
    try {
      const response = await getAnnouncementAPI();
      setAnnouncements(response.data || response); 
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  return (
    <>
      <Header />

      <div className="text-center mt-9">
        <h1 className="text-3xl font-bold text-emerald-800">
          Information Desk: Announcements
        </h1>
      </div>

      <div className="px-6 pb-10">
        {announcements.length === 0 ? (
          <p className="text-center text-gray-600 mt-10 text-lg">
            No announcements available
          </p>
        ) : (
          announcements.map((item) => (
            <div
              key={item._id}
              className="bg-gray-100 p-6 rounded-lg shadow-md border-l-4 border-yellow-600 mt-7"
            >
              <div className="flex items-center mb-3">
                <span className="text-blue-600 text-2xl mr-2">📢</span>
                <h2 className="text-xl font-bold text-red-700">{item.title}</h2>
              </div>

              <p className="text-gray-600">
                <strong>Date:</strong> {item.date}
              </p>

              <p className="text-gray-600">
                <strong>Time:</strong> {item.time}
              </p>

              <p className="text-gray-700 mt-2">{item.announcement}</p>

              <p className="text-gray-700 font-bold mt-2">For More Details →</p>
              <p className="text-gray-700 font-semibold">
                Contact: +91 6678948810
              </p>
            </div>
          ))
        )}
      </div>

      <Footer />
    </>
  );
}

export default ViewAnnouncement;