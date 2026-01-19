export type TUserType = "private" | "business";
export type TUserStatus = 0 | 1 | 2;
export type TUserCountry = {
  _id: string;
  name: string;
  names: { de: string; en: string };
};
export type TUserWallet = {
  _id: string;
  user: string;
  virtualGFT: number;
  virtualGFTs: { [key: string]: string };
};
export interface IUser {
  _id: string;
  name: string;
  lastName: string;
  email: string;
  gft: number;
  country: TUserCountry;
  userType: TUserType;
  status: TUserStatus;
  createdAt?: string;
  position?: string;
  company?: string;
  taxID?: string;
  userWallet?: TUserWallet;
  street?: string;
  zipCode?: string;
  houseNo?: string;
  roles: string[];
}
