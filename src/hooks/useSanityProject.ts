import { useState, useEffect } from "react";
import { client } from "@/lib/sanity";

export interface SanityProjectData {
  title: string;
  mainImage: any;
  gallery: any[];
}

export const useSanityProject = (backendId: string | undefined | null) => {
  const [data, setData] = useState<SanityProjectData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!backendId) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Die magische Query: Finde das Dokument, wo backendId übereinstimmt
        const query = `*[_type == "project" && backendId == "${backendId}"][0]{
          title,
          mainImage,
          gallery
        }`;
        
        const result = await client.fetch(query);
        setData(result);
      } catch (error) {
        console.error("Sanity Fetch Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [backendId]);

  return { sanityData: data, isSanityLoading: isLoading };
};