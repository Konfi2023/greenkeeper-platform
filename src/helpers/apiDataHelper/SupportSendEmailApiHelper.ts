interface SendEmailPayload {
  firstname: string;
  lastname: string;
  email: string;
  news: string;
}

interface SendEmailResponse {
  title: string;
  text: string;
  firstName: string;
  lastName: string;
  email: string;
}

export const SupportSendEmailApiHelper: (
  payload: SendEmailPayload,
) => SendEmailResponse = (payload) => {
  return {
    title: `${payload.firstname} ${payload.lastname}`,
    email: payload.email,
    firstName: payload.firstname,
    lastName: payload.lastname,
    text: payload.news,
  };
};
