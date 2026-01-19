export const ENDPOINTS = {
  support: {
    sendEmail: "/support/sendEmail",
  },
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    verifyToken: "/auth/verifyToken",
    finalizeRegister: "/auth/finalizeRegister",
    forgotPassword: "/auth/forgotPassword",
    setPassword: "/auth/setPassword",
    deleteAccount: "/account/delete",
  },
  country: { list: "/country/list" },
  project: {
    myProjects: "/project/mine",
    create: "/project/create",
    edit: "/project/edit",
    delete: "/project/delete",
    singleProject: "/project/get",
    certificate: "/certificate/get",
  },
  products: { list: "/product/list" },
  media: {
    get: "/media/get",
    pdf: "/upload-pdf",
    image: "/upload-image",
  },
  buy: { buyGft: "/buy/buyGft" },
  utilize: { utilizeGft: "/wallet/utilize" },
  profile: {
    get: "/profile/get",
    edit: "/profile/edit",
  },
  transactions: {
    list: "/transaction/list",
    syncInvoice: "/payment/invoice/pdf",
    singleTransaction: "/transaction/get",
  },
  payment: {
    detail: "/payment/get",
  },
  certificate: {
    validate: "/certificate/validate",
  },
  landing: "/landing",
  lead: {
    submit: "/lead/submit",
  },
  meeting: {
    set: "/meeting/set",
    getValidTimes: "/meeting/valid-time/get",
    validateEmail: "/meeting/validate-email",
  },
};
