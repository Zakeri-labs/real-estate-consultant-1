export const SITE = {
  whatsapp: "971501870144",
  whatsappNumber: "+971 50 187 0144",
  instagram: "https://instagram.com/mahmudhaghzade",
  instagramHandle: "@mahmudhaghzade",
  email: "contact@mahmoodhaghzadeh.com",
  location: "Sheikh Zayed Road, Dubai, UAE",
  company: "Grand Vision Real Estate LLC",
};

export const waLink = (msg = "Hello Mahmood, I would like a Dubai real estate consultation.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
