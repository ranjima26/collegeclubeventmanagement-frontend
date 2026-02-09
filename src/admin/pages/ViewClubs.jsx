import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { Link } from "react-router-dom";
import { IoIosAddCircleOutline } from "react-icons/io";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { toast } from "react-toastify";
import { addClubAPI, getAllClubAPI } from "../../services/allAPI";
import SERVERURL from "../../services/serverURL";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

function ViewClubs() {

  //  State
  const token = sessionStorage.getItem("token");
  const [allClubs, setAllClubs] = useState([]);


  const [open, setOpen] = useState(false);

  const [clubDetails, setClubDetails] = useState({
    clubName: "",
    description: "",
    clubImage: null,
  });

  //  Modal Handlers
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const fetchAllClubs = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const result = await getAllClubAPI(reqHeader);

      if (result.status === 200) {
        setAllClubs(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAllClubs();
  }, []);




  //  Add Club
  const handleAddClub = async () => {


    const { clubName, description, clubImage } = clubDetails;

    if (!clubName || !description || !clubImage) {
      toast.info("Fill the form completely");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const reqBody = new FormData();
    reqBody.append("clubName", clubName);
    reqBody.append("description", description);
    reqBody.append("clubImage", clubImage);

    try {
      const result = await addClubAPI(reqBody, reqHeader);

      if (result.status === 200) {
        toast.success("Club Added Successfully");

        // Reset Form
        setClubDetails({
          clubName: "",
          description: "",
          clubImage: null,
        });

        handleClose();
      } else {
        toast.error("Error in adding club");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  console.log(allClubs);

  return (
    <>
      <AdminHeader />

      <div className="flex">
        <AdminSidebar />

        <div className="flex-1 min-h-screen bg-yellow-50 px-6 py-12">
          <h1 className="text-3xl font-bold text-center text-yellow-800 mb-10">
            Explore Our Clubs
          </h1>

          {/*  club cards here */}
          {/* ------------------------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {allClubs.length === 0 ? (
              <p className="text-gray-600 text-center col-span-2">
                No clubs available
              </p>
            ) : (
              allClubs.map((club, index) => (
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

                    <p className="text-gray-600 mb-4">
                      {club.description}
                    </p>

                    <Link
                      to={`/admin/clubs/members/${club._id}`}
                      className="inline-block bg-yellow-700 text-white px-4 py-2 rounded-full hover:bg-yellow-800 transition"
                    >
                      View Members
                    </Link>
                  </div>
                </div>
              ))
            )}
            {/* //add club card */}
            <div className="w-full bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="p-5  mt-20 text-center">
                <p className="text-red-600 mb-4 font-bold text-xl ">
                  Add New Club
                </p>
                <button
                  onClick={handleOpen}
                  className="flex justify-center items-center w-full"
                >
                  <IoIosAddCircleOutline className="text-6xl text-yellow-700 hover:text-yellow-800 transition" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
      {/* </div> */}

      {/*  Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography
            variant="h6"
            align="center"
            sx={{ color: "#f6a00bff", mb: 2 }}
          >
            Add New Club
          </Typography>

          <form className="space-y-6" onSubmit={handleAddClub}>
            {/* Club Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Club Name
              </label>
              <input
                type="text"
                name="clubName"
                className="w-full border border-gray-300 rounded px-4 py-2"
                value={clubDetails.clubName}
                onChange={(e) =>
                  setClubDetails({ ...clubDetails, clubName: e.target.value })
                }



                required
                placeholder="Club Name"
              />
            </div>

            {/* Club Image */}


            <label
              htmlFor="clubImage"
              className="w-full border border-gray-300 rounded px-4 py-2 block cursor-pointer"
            >
              <input
                type="file"
                id="clubImage"
                onChange={(e) =>
                  setClubDetails({ ...clubDetails, clubImage: e.target.files[0] })
                }
                hidden
              />
              Upload Club Image
            </label>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                rows="4"
                className="w-full border border-gray-300 rounded px-4 py-2"
                value={clubDetails.description}
                onChange={(e) =>
                  setClubDetails({
                    ...clubDetails,
                    description: e.target.value,
                  })
                }

                required
                placeholder="Description"
              />
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <button
                type="submit"
                className="w-full bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800"
              >
                Add Club
              </button>

              <button
                type="button"
                onClick={handleClose}

                className="w-full bg-red-700 text-white px-6 py-2 rounded hover:bg-red-800"
              >
                Cancel
              </button>
            </div>
          </form>
        </Box>
      </Modal>
    </>
  );
}

export default ViewClubs;
