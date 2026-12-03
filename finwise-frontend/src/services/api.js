import axios from "axios";

const api = axios.create({
    baseURL: "https://finwise-gbeg.onrender.com/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;