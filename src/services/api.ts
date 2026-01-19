import axios from "axios";
import { BASE_URL } from "@/config";
import { getSession } from "@/utils/jwt";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    lt: getSession(),
  },
});
