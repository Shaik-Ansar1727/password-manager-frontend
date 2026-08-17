// const base_url = "http://localhost:8080/";
import api from "./api";

export const login = async (email, password) => {
  const payload = {
    email: email,
    password: password,
  };

  try {
    const response = await api.post("/auth/login", payload);
    return response.data
  } catch (error) {
    console.log(error);
  }
};
