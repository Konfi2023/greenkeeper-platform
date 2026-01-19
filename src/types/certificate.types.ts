export type ICertificateStatus =
  | "verified"
  | "pending"
  | "expired"
  | "notFound";

export interface ICertificate {
  htmlData: string | null;
  status: ICertificateStatus;
  previewHash: string;
  certificateData: {
    blockchainURL: string;
    certificateHolder: string;
    // NEU: Adressdaten
    holderAddress?: string;
    holderTaxId?: string;
    
    period: string;
    project: string;
    date: string;
    co2Estimated: number;
    co2Compensation: number;
    transactionId: string;
    productsData: {
      name: string;
      location: string;
      gft: number;
      // NEU: Bild und Link
      image?: { hash: string };
      satelliteLink?: string;
      link?: string;
    }[];
  } | null;
}

export interface ICertificateValidationPayload {
  certificateIdn: string;
}