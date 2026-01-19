export const BASE_URL =
  process.env.NEXT_PUBLIC_DEVELOPMENT === "true"
    ? process.env.NEXT_PUBLIC_BASE_URL_DEVELOPMENT
    : process.env.NEXT_PUBLIC_BASE_URL;

export const paths = {
  auth: {
    login: "/auth/login",
    signup: "/auth/sign-up",
    resetPassword: "/auth/reset-password",
    deleteAccount: '/auth/delete-account'
  },
};

export const GoogleTagID = process.env.NEXT_PIBLIC_GOOGLE_TAG_ID;
