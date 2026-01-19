import { api } from "@/services/api";
import { ENDPOINTS } from "@/services/urls";
import { UserTypeValuesTypes } from "@/forms";

export interface AuthSignUpRequestTypes {
  email: string;
  password: string;
}

export interface AuthVerifyTokenRequestTypes {
  usage: "register";
  email: string;
  verifyToken: string;
}

export interface AuthFinalizeRegisterRequestTypes extends UserTypeValuesTypes {
  verifyToken: string;
}

export const login = () => {};

export const register = async (body: AuthSignUpRequestTypes) => {
  const response = await api.post(ENDPOINTS.auth.register, body);

  return response.data;
};

export const finalizeRegister = async (
  body: AuthFinalizeRegisterRequestTypes,
) => {
  const response = await api.post(ENDPOINTS.auth.finalizeRegister, body);

  return response.data;
};
export const verifyToken = async (body: AuthVerifyTokenRequestTypes) => {
  const response = await api.post(ENDPOINTS.auth.verifyToken, body);

  return response.status === 200;
};
