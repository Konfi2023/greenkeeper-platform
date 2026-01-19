export interface IMedia extends Omit<File, "type"> {
  _id: string;
  hash: string;
  size: number;
  type: number; // oder string, je nach API
  mimeType: "image/jpeg" | string;
  i: {
    w: number;
    h: number;
  };
  name: string;
  preview?: string | undefined;
}

export interface ISubmitLeadPayload {
  name: string;
  email: string;
  country: string;
  city: string;
}