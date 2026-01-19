export interface IProject {
  _id: string;
  name: string;
  description: string;
  co2: number;
  co2Compensation: number;
  createdAt?: string;
  startDate?: string;
  endDate?: string;
  certificateBurnHash?: string;
  user?: string;
  status?: number;
  // Falls du Bilder im Dashboard anzeigen willst:
  image?: {
    hash: string;
  };
}