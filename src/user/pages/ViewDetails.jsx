import React, { useEffect, useState } from 'react';
import Header from '../../common/components/Header';
import Footer from '../../common/components/Footer';
import { Link, useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { toast } from 'react-toastify';
import { getAllClubAPI, joinClubAPI } from '../../services/allAPI';
import SERVERURL from '../../services/serverURL';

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

function ViewDetails() {
  const [selectClubId, setSelectClubId] = useState(null);
  const [reason, setReason] = useState("");
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  // get all clubs
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const token =
          sessionStorage.getItem("token");

        if (!token) {
          console.log("No token found");
          setClubs([]);
          setLoading(false);
          return;
        }

        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };

        const result = await getAllClubAPI(reqHeader);
        console.log( result);

        if (result?.status === 200 && Array.isArray(result.data)) {
          setClubs(result.data);
        } else {
          console.log("Unexpected API response:", result.data);
          setClubs([]);
        }
      } catch (error) {
        console.log("Error fetching clubs:", error);
        setClubs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  // ✅ Modal state
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // ✅ Handle Join Club
  const handleJoin = async () => {
    try {
      if (!reason.trim()) {
        toast.info("Please enter a reason");
        return;
      }

      const token = sessionStorage.getItem("token") 

      if (!token) {
        toast.error("You must be logged in to join a club");
        return;
      }

      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const reqBody = {
        clubId: selectClubId,
        reason,
      };

      const result = await joinClubAPI(reqBody, reqHeader);
      console.log( result);

      if (result.status === 200) {
        toast.success("Join  successfully!");
        setReason("");
        handleClose();
      } else {
        toast.warning("Failed to submit join ");
      }
    } catch (error) {
      console.log( error);
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-yellow-50 px-6 py-12">
        <h1 className="text-3xl font-bold text-center text-yellow-800 mb-10">
          Explore Our Clubs
        </h1>

        {/* ✅ Loading State */}
        {loading ? (
          <p className="text-center text-gray-600">Loading clubs...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {Array.isArray(clubs) && clubs.length > 0 ? (
              clubs.map((club) => (
                <div
                  key={club._id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    className="w-full h-48 object-cover"
                    src={`${SERVERURL}/imageuploads/${club.clubImage}`}
                    alt={club.clubName}
                  />

                  <div className="p-5 text-center">
                    <h2 className="text-xl font-semibold text-yellow-700 mb-2">
                      {club.clubName}
                    </h2>

                    <p className="text-gray-600 mb-4">{club.description}</p>

                    <Link
                      to={`/clubs/members/${club._id}`}
                      className="inline-block bg-yellow-700 text-white px-4 py-2 rounded-full hover:bg-yellow-800 transition"
                    >
                      View Members
                    </Link>

                    <button
                      onClick={() => {
                        setSelectClubId(club._id);
                        handleOpen();
                      }}
                      className="inline-block bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition ms-3"
                    >
                      Join Club
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-3 text-gray-600">
                No clubs available.
              </p>
            )}
          </div>
        )}
      </div>

      {/* ✅ Join Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            align="center"
            style={{ color: "#ce1414ff" }}
          >
            Join the Club
          </Typography>

          <form className="space-y-4 bg-yellow-50 p-3">
            <textarea
              name="reason"
              placeholder="Why do you want to join?"
              rows="3"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            ></textarea>

            <button
              type="button"
              onClick={handleJoin}
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="w-full bg-red-700 text-white py-2 rounded hover:bg-red-800"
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

export default ViewDetails;