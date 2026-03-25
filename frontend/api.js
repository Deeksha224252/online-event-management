import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

/* BOOKING */
export const createBooking = (data) => API.post("/book", data);

/* GET BOOKINGS */
export const getBookings = () => API.get("/bookings");

/* UPDATE STATUS */
export const updateStatus = (id, status) =>
  API.put(`/status/${id}`, { status });

export default API;