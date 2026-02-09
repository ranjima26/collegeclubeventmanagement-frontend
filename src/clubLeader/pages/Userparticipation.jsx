import React, { useEffect, useState } from "react";
import ClubLeaderHeader from "../components/ClubLeaderHeader";
import ClubLeaderFooter from "../components/ClubLeaderFooter";
import { getallParticipationRequestAPI, updateParticipationStatusAPI } from "../../services/allAPI";
import { toast } from "react-toastify";



function Userparticipation() {
    const [requests, setRequests] = useState([]);

    // getparticipation requests
    const getRequests = async () => {
        try {
            const result = await getallParticipationRequestAPI();
            console.log(result);

            setRequests(result.data || result);
        } catch (error) {
            console.log("Error fetching requests:", error);
        }
    };

    // Approve request
    const handleApprove = async (id) => {
        try {
            await updateParticipationStatusAPI(id, { status: "approved" });
            toast.success("Participation request Approved");


            getRequests(); // refresh list
        } catch (error) {
            console.log("Error approving:", error);
        }
    };

    // Reject request
    const handleReject = async (id) => {
        try {
            await updateParticipationStatusAPI(id, { status: "rejected" });
            toast.error("Participation request rejected!!");

            getRequests(); // refresh list
        } catch (error) {
            console.log("Error rejecting:", error);
        }
    };

    useEffect(() => {
        getRequests();
    }, []);

    return (
        <>
            <ClubLeaderHeader />

            <div className="min-h-screen bg-green-50 px-6 py-10">
                <h1 className="text-3xl font-bold text-green-800 text-center mb-8">
                    Event Participation Requests
                </h1>

                <div className="max-w-5xl mx-auto grid gap-6">
                    {requests.length === 0 ? (
                        <p className="text-center text-gray-600">
                            No participation requests found
                        </p>
                    ) : (
                        requests.map((req) => (
                            <div
                                key={req._id}
                                className="bg-white shadow-md rounded-lg p-5 border border-gray-200"
                            >
                                <h2 className="text-xl font-semibold text-green-700 mb-2">
                                    {req.eventId?.title || "Event"}
                                </h2>

                                <p className="text-gray-700">
                                    <strong>Club:</strong> {req.clubName}
                                </p>

                                <p className="text-gray-700">
                                    <strong>User Name:</strong> {req.name}
                                </p>

                                <p className="text-gray-700">
                                    <strong>Email:</strong> {req.email}
                                </p>

                                <p className="text-gray-700 mt-2">
                                    <strong>Status:</strong>{" "}
                                    <span
                                        className={
                                            req.status === "pending"
                                                ? "text-yellow-600 font-semibold"
                                                : req.status === "approved"
                                                    ? "text-green-600 font-semibold"
                                                    : "text-red-600 font-semibold"
                                        }
                                    >
                                        {req.status}
                                    </span>
                                </p>

                                {req.status === "pending" && (
                                    <div className="flex gap-3 mt-4">
                                        <button
                                            onClick={() => handleApprove(req._id)}
                                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() => handleReject(req._id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            <ClubLeaderFooter />
        </>
    );
}

export default Userparticipation;