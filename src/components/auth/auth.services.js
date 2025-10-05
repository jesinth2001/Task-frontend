
import { client } from "../../utility/client";


export const loginValidationRules = {
  email: [
    { required: true, message: "Please enyer your email" },
    { type: "email", message: "Please enter a valid email" },
  ],
  password: [
    { required: true, message: "Please enter your password" },
    // { min: 8, message: "Password must be at least 8 characters!" },
  ],
};


export const loginUser = async (credentials) => {
  try {
    const { data } = await client.post("/auth/login", credentials);
    return data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
};
