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
}

export const PROJECTS: Project[] = [
  { id: "p1", name: "Marina Bay Residences", location: "Dubai Marina", developer: "EMAAR", price: "1.2M AED", plan: "60/40 post-handover", image: marina, type: ["apartment", "offplan"] },
  { id: "p2", name: "Downtown Skyline", location: "Downtown Dubai", developer: "EMAAR", price: "1.8M AED", plan: "20/80", image: downtown, type: ["apartment", "ready", "luxury"] },
  { id: "p3", name: "Palm Signature Villa", location: "Palm Jumeirah", developer: "Nakheel", price: "12M AED", plan: "Cash / Mortgage", image: palm, type: ["villa", "luxury", "ready"] },
  { id: "p4", name: "Business Bay Heights", location: "Business Bay", developer: "SOBHA", price: "950K AED", plan: "50/50", image: businessbay, type: ["apartment", "offplan"] },
  { id: "p5", name: "Burj Penthouse Collection", location: "Downtown", developer: "MERAAS", price: "9.5M AED", plan: "Custom", image: penthouse, type: ["luxury", "ready"] },
  { id: "p6", name: "Sheikh Zayed Offices", location: "Sheikh Zayed Rd", developer: "DMCC", price: "2.1M AED", plan: "30/70", image: office, type: ["commercial", "offplan"] },
  { id: "p7", name: "Vincitore Villas", location: "Arjan", developer: "VINCITORE", price: "1.6M AED", plan: "Post-handover", image: villas, type: ["villa", "offplan"] },
  { id: "p8", name: "Tiger Tower Residences", location: "JVC", developer: "Tiger Properties", price: "490K AED", plan: "10/90", image: apartments, type: ["apartment", "ready"] },
];
