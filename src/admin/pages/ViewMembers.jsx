import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../../common/components/Header';
import Footer from '../../common/components/Footer';
import AdminHeader from '../components/AdminHeader';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

import { getAllClubMembersAPI } from '../../services/allAPI';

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

function ViewMembers({ role }) {
  const { id } = useParams();
  const isAdmin = role === 'admin';

  // modal
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // states
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clubDetails, setClubDetails] = useState([]);

  const loadMembers = async (id) => {
    try {
      const result = await getAllClubMembersAPI(id);
      console.log( result);

      if (result?.status === 200 && Array.isArray(result.data.members)) {
        setMembers(result.data.members);//storing members
        setClubDetails(result.data);//storing club data
      } else {
        console.log("API Error:", result.data);
        setMembers([]);
      }
    } catch (err) {
      console.log("API Call Failed:", err);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers(id);
  }, [id]);

  

  if (loading) {
    return <p className="text-center text-yellow-700 text-lg">Loading members...</p>;
  }

  return (
    <>
      {isAdmin ? <AdminHeader /> : <Header />}

      <div className="min-h-screen bg-yellow-50 px-6 py-12">

        <h1 className="text-3xl font-bold text-yellow-800 mb-6 text-center">
          {clubDetails.name}
        </h1>

        {/* Back Button */}
        {isAdmin ? (
          <div className="text-center mb-6">
            <Link
              to="/admin-home"
              className="inline-block bg-yellow-700 text-white px-4 py-2 rounded-full hover:bg-yellow-800 transition"
            >
              ← Back to Admin Home
            </Link>
          </div>
        ) : (
          <Link
            to={`/club/${id}`}
            className="text-yellow-700 underline text-sm hover:text-yellow-800 block text-center mb-6"
          >
            ← Back to Club Details
          </Link>
        )}

        {/* Members List */}
        {members.length === 0 ? (
          <p className="text-center text-gray-600">No members added yet.</p>
        ) : (
          <ul className="max-w-md mx-auto space-y-4">
            {members.map((member, index) => (
              <li key={index} className="bg-white p-4 rounded shadow text-center relative">
                
                <h2 className="text-lg font-semibold text-yellow-700">
                  {member.username}
                </h2>

                <p className="text-gray-600">Email: {member.email}</p>
                <p className="text-gray-600">Reason: {member.reason}</p>

                
              </li>
            ))}
          </ul>
        )}

        
        {isAdmin && (
          <div className="text-center mt-8">
            {/* Assign Leader button removed for now */}
          </div>
        )}
      </div>

      {!isAdmin && <Footer />}

      {/* Leader Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" align='center' sx={{ color: '#f36262ff' }}>
            New Leader
          </Typography>

          <form className='space-y-4'>
            <input type="text" placeholder='Name' className="w-full border border-gray-300 rounded px-3 py-2" />
            <input type="text" placeholder='Role' className="w-full border border-gray-300 rounded px-3 py-2" />

            <button
              type="button"
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800"
            >
              Add
            </button>

            <button
              type="button"
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-800"
              onClick={handleClose}
            >
              Cancel
            </button>
          </form>
        </Box>
      </Modal>
    </>
  );
}

export default ViewMembers;