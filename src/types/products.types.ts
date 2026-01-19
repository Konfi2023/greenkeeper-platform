import { IMedia } from "./general.types";

export interface IProduct {
  _id: string;
  name: string;
  link: string;
  area: string;
  totalGft: number;
  location: string;
  gftAvailable: number;
  image?: IMedia; // Nutzt das Interface aus general.types.ts
  status: number; // 5 = Sold Out
  
  // Optionale Felder, die manchmal genutzt werden:
  description?: string;
  reservedCount?: number;
  ForstvertragPDF?: IMedia;
  MarketingmaterialienPDF?: IMedia;
  projektBeschreibungPDF?: IMedia;
  jahresberichtPDF?: IMedia;
}