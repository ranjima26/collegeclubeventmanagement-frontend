import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ClubLeaderFooter from "../components/ClubLeaderFooter";
import ClubLeaderHeader from "../components/ClubLeaderHeader";
import { getAllClubMembersAPI } from "../../services/allAPI";

function ViewClubMembers() {
  const { clubId } = useParams();

  const [members, setMembers] = useState([]);
  const [clubDetails, setClubDetails] = useState({});
  const [loading, setLoading] = useState(true);

  const loadMembers = async () => {
    try {
      const result = await getAllClubMembersAPI(clubId);
      console.log( result);

      if (result?.status === 200 && Array.isArray(result.data.members)) {
        setMembers(result.data.members);
        setClubDetails(result.data);
      } else {
        setMembers([]);
      }
    } catch (err) {
      console.log("Error:", err);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, [clubId]);

  if (loading) {
    return (
      <p className="text-center text-yellow-700 text-lg mt-10">
        Loading members...
      </p>
    );
  }

  return (
    <>
      <ClubLeaderHeader />

      <div className="min-h-screen bg-yellow-50 px-6 py-12">

        {/* Club Name */}
        <h1 className="text-3xl font-bold text-yellow-800 mb-6 text-center">
          {clubDetails.name}
        </h1>

        {/* Back Button */}
        <Link
          to={"/view-club"}
          className="text-yellow-700 underline text-sm hover:text-yellow-800 block text-center mb-6"
        >
          ← Back to Club Details
        </Link>

        {/* Members List */}
        {members.length === 0 ? (
          <p className="text-center text-gray-600">No members added yet.</p>
        ) : (
          <ul className="max-w-md mx-auto space-y-4">
            {members.map((member, index) => (
              <li
                key={index}
                className="bg-white p-4 rounded shadow text-center"
              >
                <h2 className="text-lg font-semibold text-yellow-700">
                  {member.username}
                </h2>

                <p className="text-gray-600">Email: {member.email}</p>
                <p className="text-gray-600">Reason: {member.reason}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ClubLeaderFooter />
    </>
  );
}

export default ViewClubMembers;