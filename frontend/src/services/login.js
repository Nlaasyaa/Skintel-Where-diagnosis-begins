import axios from "axios";
//const baseUrl = `${process.env.REACT_APP_API_BASE_URL}/api/v1/login/`;
const baseUrl = "http://localhost:3001/api/v1/login/";

const login = async (credentials) => {
  const response = await axios.post(baseUrl, credentials);
  return response.data;
};

const exportedObject = { login };

export default exportedObject;
