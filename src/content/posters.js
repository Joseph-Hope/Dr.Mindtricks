// Everything on /services/posters.
export const kinds = [
  "Advertising posters", "Product adverts", "Promotional flyers", "Event posters", "Social media adverts", "Brand campaigns",
  "Digital banners", "Marketing graphics", "Motion posters", "Campaign identity",
];

// Drawn to scale on the page. Also the choices in the contact form.
export const sizes = [
  { name: "Instagram portrait", width: 1080, height: 1350 },
  { name: "Instagram square", width: 1080, height: 1080 },
  { name: "Story or Reel cover", width: 1080, height: 1920 },
  { name: "YouTube thumbnail", width: 1280, height: 720 },
];

export const steps = [
  { title: "Brief", text: "Tell me what the poster is for, who should see it and what they should do next." },
  { title: "Material", text: "Send your text, photos, logo and any posters you like the feel of." },
  { title: "Direction", text: "We agree on the look before I design in detail." },
  { title: "Draft", text: "You see a first design and tell me what works and what doesn't." },
  { title: "Revisions", text: "I refine it with your notes." },
  { title: "Delivery", text: "You receive finished files in the sizes you asked for." },
];

// Finished posters, shown once there is at least one:
// { src: "/images/posters/name.webp", alt: "What it shows", title: "Name", note: "Self-initiated concept", width: 1080, height: 1350 }
export const posters = [];
