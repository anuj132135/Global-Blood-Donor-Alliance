import axios from "axios";

const hospitalApi = axios.create({
  baseURL: "http://localhost:9000/hospital/api",
  withCredentials: true,
});

export default hospitalApi;