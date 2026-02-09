import React, { useState, useEffect } from "react";
import ClubLeaderFooter from "../components/ClubLeaderFooter";
import ClubLeaderHeader from "../components/ClubLeaderHeader";
import { addAnnouncementAPI, getAnnouncementAPI } from "../../services/allAPI";
import { toast } from "react-toastify";

function AnnouncementGenerator() {
  const [formData, setFormData] = useState({
    clubName: "",
    announcement: "",
    date: "",
    time: "",
  });

  const [announcements, setAnnouncements] = useState([]);

  
  // Add announcement
  const handlePostAnnouncement = async () => {
    const { clubName, announcement, date, time } = formData;

    if (!clubName || !announcement || !date || !time) {
      toast.info("Please fill all fields");
      return;
    }

    const reqBody = {
      title: clubName,
      announcement,
      date,
      time,
      
    };

    try {
      const result = await addAnnouncementAPI(reqBody);
      console.log(result);
      

      if (result.status === 200) {
        toast.success("Announcement added successfully");

        // Clear form
        setFormData({
          clubName: "",
          announcement: "",
          date: "",
          time: "",
        });

        // Refresh announcements
        fetchAnnouncements();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add announcement");
    }
  };

  // getting all in below the form announcements
  const fetchAnnouncements = async () => {
    try {
      

      const result = await getAnnouncementAPI();
      console.log(result);
      
      if (result.status === 200) {
        setAnnouncements(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  return (
    <>
      <ClubLeaderHeader />

      <div className="min-h-screen bg-gray-100 p-6 font-sans">
        <h1 className="text-3xl font-bold text-center text-yellow-800 mb-8">
          📣 Club Leader Announcement Page
        </h1>

        {/* Form Section */}
        <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md mb-10">
          <h2 className="text-xl font-semibold text-emerald-700 mb-4">
            Add New Announcement
          </h2>

          <form>
            {/* Club Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Club Name
              </label>
              <input
                type="text"
                name="clubName"
                value={formData.clubName}
                onChange={(e) =>
                  setFormData({...formData,clubName:e.target.value})
                }
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Enter club name"
              />
            </div>

            {/* Announcement */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Announcement
              </label>
              <textarea
                name="announcement"
                value={formData.announcement}
                onChange={(e) =>
                  setFormData({...formData,announcement:e.target.value})
                }
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                placeholder="Write your announcement"
              />
            </div>

            {/* Date & Time */}
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({...formData,date:e.target.value})
                  }
                  className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700">
                  Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({...formData,time:e.target.value})
                  }
                  className="mt-1 w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handlePostAnnouncement}
              className="bg-yellow-700 text-white px-4 py-2 rounded hover:bg-yellow-800 w-full"
            >
              Post Announcement
            </button>
          </form>
        </div>

        {/* Announcement Cards Section */}
        <div className="max-w-3xl mx-auto space-y-4">
          {announcements.length > 0 ? (
            announcements.map((item) => (
              <div
                key={item._id}
                className="bg-white border-l-4 border-yellow-800 p-4 shadow rounded"
              >
                <h3 className="text-lg font-semibold text-red-800">
                  {item.title}
                </h3>
                <p className="text-gray-700 mt-1">{item.announcement}</p>
                <div className="text-sm text-gray-500 mt-2">
                  📅 {item.date} ⏰ {item.time}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">No announcements yet</p>
          )}
        </div>
      </div>

      <ClubLeaderFooter />
    </>
  );
}

export default AnnouncementGenerator;