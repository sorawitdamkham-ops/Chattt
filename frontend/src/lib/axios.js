//axios เป็น HTTP client library สำหรับทำ request ไปยัง API (GET, POST, PUT, DELETE)
import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: import.meta.env.MODE === "development"? "http://localhost:5001/api": "/api",
    withCredentials: true,
})