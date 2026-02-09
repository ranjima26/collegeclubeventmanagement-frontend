import React, { useState, useEffect } from "react";
import ClubLeaderHeader from "../components/ClubLeaderHeader";
import ClubLeaderFooter from "../components/ClubLeaderFooter";

import { toast } from "react-toastify";
import {
  addClubEventAPI,
  getAllEventAPI,
  updateEventAPI,
  deleteEventAPI,
} from "../../services/allAPI";

function EventGeneratorPage() {
  const [club, setClub] = useState("");
  const [title, setTitle] = useState("");
  const [datetime, setDatetime] = useState("");
  const [venue, setVenue] = useState("");

  const [events, setEvents] = useState([]);

  // Edit modal state
  const [editOpen, setEditOpen] = useState(false);
  const [editEvent, setEditEvent] = useState(null);

  const extractDate = (dt) => dt.split("T")[0];//for date and time
  const extractTime = (dt) => dt.split("T")[1];

  useEffect(() => {
    fetchEvents();
  }, []);

  //get all events
  const fetchEvents = async () => {
    try {
      const result = await getAllEventAPI();
      console.log(result);
      
      if (result.status === 200) {
        setEvents(result.data);
      }
    } catch (err) {
      console.log("Error loading events:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!club || !title || !datetime || !venue) {
      toast.warning("Please fill all fields");
      return;
    }

    const body = {
      title,
      club,
      venue,
      date: extractDate(datetime),
      time: extractTime(datetime),
    };

    try {
      const result = await addClubEventAPI(body);

      if (result.status === 200) {
        toast.success("Event created successfully!");
        setClub("");
        setTitle("");
        setDatetime("");//refresh 
        setVenue("");
        fetchEvents();
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  //delete event
  const handleDelete = async (id) => {
    try {
      const result = await deleteEventAPI(id);
      console.log(result);
      
      if (result.status === 200) {
        toast.success("Event deleted");
        fetchEvents();
      }
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  
  const openEditModal = (event) => {
    setEditEvent(event);
    setEditOpen(true);
  };

  // udate event
  const handleUpdate = async () => {
    try {
      const result = await updateEventAPI(editEvent._id, editEvent);
      if (result.status === 200) {
        toast.success("Event updated");
        setEditOpen(false);
        fetchEvents();
      }
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <>
      <ClubLeaderHeader />

      <div className="min-h-screen bg-emerald-50 px-6 py-12">
        <h1 className="text-3xl font-bold text-red-800 mb-8 text-center">
          📝Create an Event
        </h1>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
        >
          <select
            name="club"
            value={club}
            onChange={(e) => setClub(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          >
            <option value="">Select a Club</option>
            <option value="Art Club">Art Club</option>
            <option value="Drama Club">Drama Club</option>
            <option value="Coding Club">Coding Club</option>
            <option value="Eco Club">Eco Club</option>
            <option value="Heritage Club">Heritage Club</option>
            <option value="Sports Club">Sports Club</option>
            <option value="Dance Club">Dance Club</option>
            <option value="Music Club">Music Club</option>
            <option value="Science Club">Science Club</option>
            <option value="Mathematics Club">Mathematics Club</option>
            <option value="Photography Club">Photography Club</option>
            <option value="Literature Club">Literature Club</option>
          </select>

          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <input
            type="text"
            name="venue"
            placeholder="Venue"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />

          <button
            type="submit"
            className="w-full bg-yellow-700 text-white py-2 rounded hover:bg-yellow-800 transition"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={() => {
              setClub("");
              setTitle("");
              setDatetime("");
              setVenue("");
            }}
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            Cancel
          </button>
        </form>

        {/* Display Events */}
        <h2 className="text-2xl font-bold text-emerald-800 mt-12 mb-4 text-center">
          Created Events
        </h2>

        {events.length > 0 ? (
          <div className="grid gap-6 max-w-3xl mx-auto">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-yellow-800 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600">
                  <strong>Club:</strong> {event.club}
                </p>
                <p className="text-gray-600">
                  <strong>Date:</strong> {event.date}
                </p>
                <p className="text-gray-600">
                  <strong>Time:</strong> {event.time}
                </p>
                <p className="text-gray-600">
                  <strong>Venue:</strong> {event.venue}
                </p>

                {/* Buttons */}
                <div className="flex gap-4 mt-4">
                  <button
                    onClick={() => openEditModal(event)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(event._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-red-600 text-lg">
            No events created yet.
          </p>
        )}
      </div>

      {/* EDIT MODAL */}
      {editOpen && (
        <div className="fixed inset-0 bg-white bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Event</h2>

            <input
              type="text"
              value={editEvent.title}
              onChange={(e) =>
                setEditEvent({ ...editEvent, title: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3"
            />

            <input
              type="text"
              value={editEvent.club}
              onChange={(e) =>
                setEditEvent({ ...editEvent, club: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3"
            />

            <input
              type="text"
              value={editEvent.date}
              onChange={(e) =>
                setEditEvent({ ...editEvent, date: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3"
            />

            <input
              type="text"
              value={editEvent.time}
              onChange={(e) =>
                setEditEvent({ ...editEvent, time: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3"
            />

            <input
              type="text"
              value={editEvent.venue}
              onChange={(e) =>
                setEditEvent({ ...editEvent, venue: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3"
            />

            <div className="flex justify-between mt-4">
              <button
                onClick={handleUpdate}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => setEditOpen(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <ClubLeaderFooter />
    </>
  );
}

export default EventGeneratorPage;