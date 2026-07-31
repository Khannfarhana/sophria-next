import sedanCut from "@/assets/cutouts/vehicle-sedan.webp";
import businessCut from "@/assets/cutouts/vehicle-business.webp";
import suvCut from "@/assets/cutouts/vehicle-suv.webp";
import limoCut from "@/assets/cutouts/vehicle-limo.webp";
import busCut from "@/assets/cutouts/vehicle-bus.webp";
import type { StaticImageData } from "next/image";

/** Transparent WebP fallbacks used whenever a vehicle has no custom image. */
export const VEHICLE_CUTOUTS: Record<string, StaticImageData> = {
  sedan: sedanCut,
  business: businessCut,
  suv: suvCut,
  limousine: limoCut,
  party_bus: busCut,
};

export const VEHICLE_LABELS: Record<string, string> = {
  sedan: "Luxury Sedan",
  business: "Business Class",
  suv: "Luxury SUV",
  limousine: "Stretch Limousine",
  party_bus: "Party Bus",
};
