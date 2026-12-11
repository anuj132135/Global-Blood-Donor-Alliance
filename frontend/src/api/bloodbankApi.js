import axios from "axios";

const bloodbankApi = axios.create({
  baseURL: "http://localhost:9000/bloodbank/api",
  withCredentials: true,
});

export default bloodbankApi;