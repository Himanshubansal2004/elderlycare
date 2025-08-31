import axios from "axios";

const API_URL = "http://localhost:5000/api/volunteers";

// Fetch all volunteers
export const getVolunteers = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch volunteers";
  }
};

// // Register as a volunteer
// export const registerVolunteer = async (volunteerData) => {
//     try {
//         const response = await axios.post(API_URL, {
//             key1: volunteerData.value1, // Ensure value1 exists in volunteerData
//             key2: volunteerData.value2  // Ensure value2 exists in volunteerData
//         });
//         return response.data;
//     } catch (error) {
//         console.error("Error registering volunteer:", error);
//         throw error;
//     }
// };

// Register as a volunteer
export const registerVolunteer = async (volunteerData) => {
  try {
    const response = await axios.post(API_URL, volunteerData);
    return response.data;
  } catch (error) {
    console.error("Error registering volunteer:", error);
    throw error.response?.data?.message || "Failed to register volunteer";
  }
};
