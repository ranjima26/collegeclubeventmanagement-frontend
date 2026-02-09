import { common } from "@mui/material/colors"
import commonAPI from "./commonAPI"
import SERVERURL from "./serverURL"

//register
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/register`, reqBody) //add
}

//login
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/login`, reqBody)
}

//add club admin
export const addClubAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVERURL}/add-club`, reqBody, reqHeader)
}

//fetch all clubs
export const getAllClubAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/get-all-clubs`, "", reqHeader)
}

//get club members
export const getAllClubMembersAPI = async (id) => {
    return await commonAPI("GET", `${SERVERURL}/clubs/members/${id}`, "",{})
}

//join club member add
export const joinClubAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVERURL}/join-club`, reqBody, reqHeader)
}


//event participation user

export const participateEventAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVERURL}/event-participate`, reqBody, reqHeader)
}

//get all event user
export const getAllEventAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/get-all-events`)
}

//add event clubleader
export const addClubEventAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/event-add`, reqBody)
}

//delete clubleader
export const deleteEventAPI = async (id) => {
    return await commonAPI("DELETE", `${SERVERURL}/event-delete/${id}`, "")
}

//update event clubleader
export const updateEventAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${SERVERURL}/event-update/${id}`, reqBody)
}

//updateing event participation approve/reject clubleader
export const updateParticipationStatusAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${SERVERURL}/update-status/event-participation/${id}`, reqBody)
}

//fetch event participation clubleader side

export const getallParticipationRequestAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/clubleader-fetch-event`)
}

//add annoncement clubleader
export const addAnnouncementAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/add-announcement`, reqBody )
}

//get announcement clubleader
export const getAnnouncementAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/get-aanouncement`)
}

//get allmembers count admin
export const getAllMembersCountAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/club/members`,{},reqHeader)
}



