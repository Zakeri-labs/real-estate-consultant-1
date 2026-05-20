import marina from "@/assets/project-marina.jpg";
import downtown from "@/assets/project-downtown.jpg";
import palm from "@/assets/project-palm.jpg";
import businessbay from "@/assets/project-businessbay.jpg";
import penthouse from "@/assets/project-penthouse.jpg";
import office from "@/assets/project-office.jpg";
import villas from "@/assets/service-villas.jpg";
import apartments from "@/assets/service-apartments.jpg";

export type ProjectType = "apartment" | "villa" | "offplan" | "ready" | "commercial" | "luxury";

export interface Project {
  id: string;
  name: string;
  location: string;
  developer: string;
  price: string;
  plan: string;
  image: string;
  type: ProjectType[];
  instagramUrl: string;
}

export const PROJECTS: Project[] = [
  { id: "p1", name: "Marina Bay Residences", location: "Dubai Marina", developer: "EMAAR", price: "1.2M AED", plan: "60/40 post-handover", image: marina, type: ["apartment", "offplan"], instagramUrl: "https://www.instagram.com/p/DXwy4VGoWWg/" },
  { id: "p2", name: "Downtown Skyline", location: "Downtown Dubai", developer: "EMAAR", price: "1.8M AED", plan: "20/80", image: downtown, type: ["apartment", "ready", "luxury"], instagramUrl: "https://www.instagram.com/p/DXb48QgozzX/" },
  { id: "p3", name: "Palm Signature Villa", location: "Palm Jumeirah", developer: "Nakheel", price: "12M AED", plan: "Cash / Mortgage", image: palm, type: ["villa", "luxury", "ready"], instagramUrl: "https://www.instagram.com/p/DYSMaD7o0ev/" },
  { id: "p4", name: "Business Bay Heights", location: "Business Bay", developer: "SOBHA", price: "950K AED", plan: "50/50", image: businessbay, type: ["apartment", "offplan"], instagramUrl: "https://www.instagram.com/p/DYPPJH5o0yV/" },
  { id: "p5", name: "Burj Penthouse Collection", location: "Downtown", developer: "MERAAS", price: "9.5M AED", plan: "Custom", image: penthouse, type: ["luxury", "ready"], instagramUrl: "https://www.instagram.com/p/DX18tizoLl6/" },
  { id: "p6", name: "Sheikh Zayed Offices", location: "Sheikh Zayed Rd", developer: "DMCC", price: "2.1M AED", plan: "30/70", image: office, type: ["commercial", "offplan"], instagramUrl: "https://www.instagram.com/p/DXT2SeCIxEL/" },
  { id: "p7", name: "Vincitore Villas", location: "Arjan", developer: "VINCITORE", price: "1.6M AED", plan: "Post-handover", image: villas, type: ["villa", "offplan"], instagramUrl: "https://www.instagram.com/p/DXQ97EyIcPh/" },
  { id: "p8", name: "Tiger Tower Residences", location: "JVC", developer: "Tiger Properties", price: "490K AED", plan: "10/90", image: apartments, type: ["apartment", "ready"], instagramUrl: "https://www.instagram.com/p/DXCdXtZoey2/" },
];
