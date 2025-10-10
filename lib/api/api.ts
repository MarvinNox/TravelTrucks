import { Camper, FetchCampersHTTPSResponse } from "@/types/camper";
import axios from "axios";

export const api = axios.create({
  baseURL: "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/",
});

export const getCampers = async () => {
  const { data } = await api.get<FetchCampersHTTPSResponse>("/campers", {});

  return data;
};

export const getCamperById = async (id: string) => {
  const { data } = await api.get<Camper>(`/campers/${id}`, {});

  return data;
};
