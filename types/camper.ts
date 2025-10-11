import { iconMap } from "@/constants/camper";

type GalleryImage = {
  thumb: string;
  original: string;
};

export type Review = {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
};

export type Camper = {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  AC: boolean;
  bathroom: boolean;
  kitchen: boolean;
  TV: boolean;
  radio: boolean;
  refrigerator: boolean;
  microwave: boolean;
  gas: boolean;
  water: boolean;
  gallery: GalleryImage[];
  reviews: Review[];
};

export interface FetchCampersHTTPSResponse {
  total: number;
  items: Camper[];
}

export type Category = {
  icon: React.ReactNode;
  label: string;
  capitalize?: boolean;
};

export type IconKey = keyof typeof iconMap;
