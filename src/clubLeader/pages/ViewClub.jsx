import React, { useState, useEffect } from "react";
import ClubLeaderFooter from "../components/ClubLeaderFooter";
import ClubLeaderHeader from "../components/ClubLeaderHeader";
import { Link } from "react-router-dom";
import { getAllClubAPI } from "../../services/allAPI";
import SERVERURL from "../../services/serverURL";


function ViewClub() {
  const [clubs, setClubs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // get all clubs 

  const fetchClubs = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

        const result = await getAllClubAPI(reqHeader);
        console.log(result);
        

        if (result.status === 200) {
          setClubs(result.data);
        } else {
          console.log("Failed to fetch clubs");
        }
      } catch (error) {
        console.log("Error fetching clubs:", error);
      }
    };


  useEffect(() => {
    

    fetchClubs();
  }, []);

  // Filter clubs based on search
  const filteredClubs = clubs.filter((club) =>
    club.clubName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <ClubLeaderHeader />

      <div className="max-w-xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-emerald-800">
          🔍 Search Your Club
        </h2>

        <input
          type="text"
          placeholder="Enter your club name 🔍"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2 mb-6"
        />

        
        {filteredClubs.length === 0 ? (
          <p className="text-center text-gray-500">No clubs found</p>
        ) : (
          filteredClubs.map((club) => (
            <div
              key={club._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition mb-6"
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
                  to={`/view-clubmembers/${club._id}`}
                  className="inline-block bg-yellow-700 text-white px-4 py-2 rounded-full hover:bg-yellow-800 transition"
                >
                  View Members
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      <ClubLeaderFooter />
    </>
  );
}

export default ViewClub;