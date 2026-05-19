import s1 from "@/assets/service-apartments.jpg";
import s2 from "@/assets/service-villas.jpg";
import s3 from "@/assets/service-offplan.jpg";
import s4 from "@/assets/service-ready.jpg";
import s5 from "@/assets/service-commercial.jpg";
import s6 from "@/assets/service-residency.jpg";
import { Building2, Home, Construction, Key, Briefcase, Stamp } from "lucide-react";

export const SERVICES = [
  { id: "apartments", icon: Building2, image: s1, tKey: "s1" },
  { id: "villas", icon: Home, image: s2, tKey: "s2" },
  { id: "off-plan", icon: Construction, image: s3, tKey: "s3" },
  { id: "ready", icon: Key, image: s4, tKey: "s4" },
  { id: "commercial", icon: Briefcase, image: s5, tKey: "s5" },
  { id: "residency", icon: Stamp, image: s6, tKey: "s6" },
];
