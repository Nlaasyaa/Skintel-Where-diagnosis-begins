// In frontend/services/signup.js

import axios from "axios";

// FIX: Re-add the trailing slash, as the server expects the root route (/) of the usersRouter
//const baseUrl = `${process.env.REACT_APP_API_BASE_URL}/api/v1/users/`;

const baseUrl = "http://localhost:3001/api/v1/users/";

const signup = async (credentials) => {
  const response = await axios.post(baseUrl, credentials);
  return response.data;
};

const exportedObject = { signup };

export default exportedObject;