import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "@/config";
import { ENDPOINTS } from "@/services/urls";
import { apiHelper } from "@/helpers/apiDataHelper/apiHelper";
import { getSession } from "@/utils/jwt";
import {
  ICertificate,
  ICertificateValidationPayload,
} from "@/types/certificate.types";
import { ISubmitLeadPayload } from "@/types/general.types";

export interface AuthLoginRequestTypes {
  email: string;
  password: string;
}

export interface AuthRegisterRequestTypes {
  email: string;
  password: string;
}

export interface AuthVerifyTokenRequestTypes {
  usage: "register";
  email: string;
  verifyToken: string;
}

export interface AuthVerifyTokenRequestTypes {
  usage: "register";
  email: string;
  verifyToken: string;
}

export interface AuthFinalizeRegisterRequestTypes {
  userType: string;
  name: string;
  lastName: string;
  company: string;
  taxID: string;
}

export interface AuthForgotPasswordRequestTypes {
  email: string;
}

export interface AuthNewPasswordRequestTypes {
  email: string;
  verifyToken: string;
  password: string;
}

export interface ProjectCreateRequestTypes {
  name: string;
  co2: number;
  description: string;
}

export interface ProjectEditRequestTypes extends ProjectCreateRequestTypes {
  _id: string;
}

export interface ProjectDeleteRequestTypes {
  _id: string;
}

export interface BuyGftRequestTypes {
  basket: { product: string; gft: number }[];
}

export interface UtilizeGftRequestTypes {
  project: string;
  using: { product: string; gft: number }[];
}

export interface EditProfileRequestTypes {}

const TAGS = {
  project: { list: "project-list", single: "single-project" },
  profile: { get: "get-profile" },
  transactions: { list: "transaction-list" },
};

const convertTag = (tag: string) => ({ type: tag, id: tag });

const getMedia = (hash: string, pt?: "m1000" | false) => {
  return apiHelper(BASE_URL + ENDPOINTS.media.get, {
    hash,
    pt: pt ?? "m1000",
  });
};

const Api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    headers: {
      ...(typeof window !== "undefined" && {
        lt: getSession(),
        ln:
          JSON.parse(localStorage.getItem("language") as string)?.language ||
          "en",
      }),
    },
  }),
  tagTypes: [
    TAGS.project.list,
    TAGS.profile.get,
    TAGS.transactions.list,
    TAGS.project.single,
  ],
  endpoints: (builder) => ({
    // LOGIN
    login: builder.mutation({
      invalidatesTags: [
        convertTag(TAGS.project.list),
        convertTag(TAGS.profile.get),
      ],
      query: (body: AuthLoginRequestTypes) => ({
        url: ENDPOINTS.auth.login,
        method: "POST",
        body,
      }),
    }),
    // REGISTER
    register: builder.mutation({
      query: (body: AuthRegisterRequestTypes) => ({
        url: ENDPOINTS.auth.register,
        method: "POST",
        body,
      }),
    }),
    // VERIFY TOKEN
    verifyToken: builder.mutation({
      query: (body: AuthVerifyTokenRequestTypes) => ({
        url: ENDPOINTS.auth.verifyToken,
        method: "POST",
        body,
      }),
    }),
    // FINALIZE REGISTER
    finalizeRegister: builder.mutation({
      query: (body: AuthFinalizeRegisterRequestTypes) => ({
        url: ENDPOINTS.auth.finalizeRegister,
        method: "POST",
        body,
      }),
    }),
    // FORGOT PASSWORD
    forgetPassword: builder.mutation({
      query: (body: AuthForgotPasswordRequestTypes) => ({
        url: ENDPOINTS.auth.forgotPassword,
        method: "POST",
        body,
      }),
    }),
    // NEW PASSWORD
    newPassword: builder.mutation({
      query: (body: AuthNewPasswordRequestTypes) => ({
        url: ENDPOINTS.auth.setPassword,
        method: "POST",
        body,
      }),
    }),
    // COUNTRY
    getCountries: builder.query<
      { countries: Array<{ name: string; _id: string }> },
      unknown
    >({
      query: () => ENDPOINTS.country.list,
    }),
    // MY PROJECTS LIST
    myProjects: builder.query({
      providesTags: [convertTag(TAGS.project.list)],
      query: () => ENDPOINTS.project.myProjects,
    }),
    updateMyProject: builder.mutation({
      query: () => ({
        url: ENDPOINTS.project.myProjects,
        method: "GET",
      }),
    }),
    getSingleProject: builder.query({
      providesTags: [convertTag(TAGS.project.single)],
      query: (body) => apiHelper(ENDPOINTS.project.singleProject, body),
    }),
    // CREATE PROJECT
    createProject: builder.mutation({
      invalidatesTags: [convertTag(TAGS.project.list)],
      query: (body: ProjectCreateRequestTypes) => ({
        url: ENDPOINTS.project.create,
        method: "POST",
        body,
      }),
    }),
    // EDIT PROJECT
    editProject: builder.mutation({
      invalidatesTags: [convertTag(TAGS.project.list)],
      query: (body: ProjectEditRequestTypes) => ({
        url: ENDPOINTS.project.edit,
        method: "POST",
        body,
      }),
    }),
    // delete project
    deleteProject: builder.mutation({
      invalidatesTags: [convertTag(TAGS.project.list)],
      query: (body: ProjectDeleteRequestTypes) => ({
        url: ENDPOINTS.project.delete,
        method: "POST",
        body,
      }),
    }),
    // PRODUCTS LIST
    productList: builder.query({
      query: () => ENDPOINTS.products.list,
    }),
    // BUY GFT
    buyGft: builder.mutation({
      query: (body: BuyGftRequestTypes) => ({
        url: ENDPOINTS.buy.buyGft,
        method: "POST",
        body,
      }),
    }),
    // UTILIZE GFT
    utilizeGft: builder.mutation({
      invalidatesTags: [
        convertTag(TAGS.transactions.list),
        convertTag(TAGS.project.list),
        convertTag(TAGS.project.single),
        convertTag(TAGS.profile.get),
      ],
      query: (body: UtilizeGftRequestTypes) => ({
        url: ENDPOINTS.utilize.utilizeGft,
        method: "POST",
        body,
      }),
    }),
    // GET PROFILE
    getProfile: builder.query({
      providesTags: [convertTag(TAGS.profile.get)],
      query: () => ENDPOINTS.profile.get,
    }),
    // EDIT PROFILE
    editProfile: builder.mutation({
      invalidatesTags: [convertTag(TAGS.profile.get)],
      query: (body: EditProfileRequestTypes) => ({
        url: ENDPOINTS.profile.edit,
        method: "POST",
        body,
      }),
    }),
    // TRANSACTIONS LIST
    transactionsList: builder.query({
      providesTags: [convertTag(TAGS.transactions.list)],
      query: (body) => apiHelper(ENDPOINTS.transactions.list, body),
    }),
    getTransaction: builder.query({
      query: (body) =>
        apiHelper(ENDPOINTS.transactions.singleTransaction, body),
    }),
    // Payment detail
    paymentDetail: builder.query({
      query: (body) => apiHelper(ENDPOINTS.payment.detail, body),
    }),
    getLanding: builder.query({ query: () => ENDPOINTS.landing }),
    deleteAccount: builder.mutation({
      query: () => ({
        url: ENDPOINTS.auth.deleteAccount,
        method: "GET",
      }),
    }),
    getCertificateValidation: builder.mutation<
      ICertificate,
      ICertificateValidationPayload
    >({
      query: (body) => ({
        url: ENDPOINTS.certificate.validate,
        method: "POST",
        body,
        cache: "reload",
      }),
    }),
    submitLead: builder.mutation<unknown, ISubmitLeadPayload>({
      query: (body) => ({
        url: ENDPOINTS.lead.submit,
        method: "POST",
        body,
      }),
    }),
    getMeetingValidTimes: builder.mutation<
      { result: Array<string> },
      { date: string }
    >({
      query: (body) => ({
        url: apiHelper(ENDPOINTS.meeting.getValidTimes, body),
        method: "GET",
      }),
    }),
    setMeeting: builder.mutation({
      query: (body) => ({
        url: ENDPOINTS.meeting.set,
        method: "POST",
        body,
      }),
    }),
    meetingValidateEmail: builder.mutation({
      query: (body) => ({
        url: ENDPOINTS.meeting.validateEmail,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useVerifyTokenMutation,
  useFinalizeRegisterMutation,
  useForgetPasswordMutation,
  useNewPasswordMutation,
  useGetCountriesQuery,
  useMyProjectsQuery,
  useUpdateMyProjectMutation,
  useCreateProjectMutation,
  useEditProjectMutation,
  useDeleteProjectMutation,
  useProductListQuery,
  useGetSingleProjectQuery,
  useBuyGftMutation,
  useGetProfileQuery,
  useEditProfileMutation,
  useTransactionsListQuery,
  useGetTransactionQuery,
  useUtilizeGftMutation,
  usePaymentDetailQuery,
  useGetLandingQuery,
  useDeleteAccountMutation,
  useGetCertificateValidationMutation,
  useSubmitLeadMutation,
  useGetMeetingValidTimesMutation,
  useSetMeetingMutation,
  useMeetingValidateEmailMutation,
} = Api;
export { Api, getMedia };
