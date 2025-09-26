import axios from "axios";
import type { FormValues } from "./schema";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const registerUser = async (data: FormValues) => {
  return await axios.post(`${BASE_URL}/user`, data);
};
