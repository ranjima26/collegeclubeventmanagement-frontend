import React, { useState, useEffect } from 'react';
import Header from '../../common/components/Header';
import Footer from '../../common/components/Footer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { participateEventAPI, getAllEventAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function ViewEvent() {
  const [open, setOpen] = useState(false);

  // Selected event details
  const [selectedEventId, setSelectedEventId] = useState("");
  const [selectedClubName, setSelectedClubName] = useState("");

  // Form fields
  const [participantName, setParticipantName] = useState("");
  const [participantEmail, setParticipantEmail] = useState("");

  //for backend events
  const [events, setEvents] = useState([]);

  
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const result = await getAllEventAPI();
        if (result.status === 200) {
          setEvents(result.data);
        }
      } catch (err) {
        console.log("Error loading events:", err);
      }
    };

    fetchEvents();
  }, []);

  // Open modal with event details
  const handleOpen = (eventId, clubName) => {
    setSelectedEventId(eventId);
    setSelectedClubName(clubName);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setParticipantName("");
    setParticipantEmail("");
    setSelectedEventId("");
    setSelectedClubName("");
  };

  // Submit participation
  const handleParticipateSubmit = async (e) => {
    e.preventDefault();

    if (!participantName || !participantEmail) {
      toast.warning("Please fill all fields");
      return;
    }

    const body = {
      eventId: selectedEventId,
      name: participantName,
      email: participantEmail,
      clubName: selectedClubName
    };

    const token = sessionStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const result = await participateEventAPI(body, headers);

      if (result.status === 200) {
        toast.success("Participation request submitted!");
        handleClose();
      } else {
        toast.error(result.response?.data || "Something went wrong");
      }
    } catch (err) {
      toast.error(err.response?.data || "Something went wrong");
    }
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-green-50 px-6 py-12">
        <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">
          Upcoming Events
        </h1>

        {events.length > 0 ? (
          <div className="grid gap-6 max-w-4xl mx-auto">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold text-green-700 mb-2">
                  {event.title}
                </h2>

                <p className="text-gray-600 mb-1"><strong>Date:</strong> {event.date}</p>
                <p className="text-gray-600 mb-1"><strong>Time:</strong> {event.time}</p>
                <p className="text-gray-600 mb-1"><strong>Venue:</strong> {event.venue}</p>
                <p className="text-gray-600 mb-1"><strong>Club:</strong> {event.club}</p>
                <p className="text-gray-700 mt-2">{event.description}</p>

                <button
                  onClick={() => handleOpen(event._id, event.club)}
                  className="mt-4 bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
                >
                  Participate
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-red-600 text-lg">No upcoming events found.</p>
        )}
      </div>

      {/* Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography
            variant="h6"
            align="center"
            sx={{ color: '#dbb10aff', mb: 3 }}
          >
            Participate Here
          </Typography>

          <form onSubmit={handleParticipateSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />

            <input
              type="email"
              placeholder="Email"
              value={participantEmail}
              onChange={(e) => setParticipantEmail(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-800"
            >
              Cancel
            </button>
          </form>
        </Box>
      </Modal>

      <Footer />
    </>
  );
}

export default ViewEvent;