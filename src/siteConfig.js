// ------------------------------------------------------------------
//  Dr. Mindtricks Creative Labs: site settings
//  Leave a value as "" and the site hides whatever depends on it.
// ------------------------------------------------------------------
export const siteConfig = {
  name: "Dr. Mindtricks",
  studio: "Dr. Mindtricks Creative Labs",

  // false: prices, enquiry forms and booking buttons are replaced by "Not taking clients yet".
  // true: everything below and in src/content comes back as it was.
  takingClients: false,

  // Country code + number, digits only.
  whatsappNumber: "254742006166",
  whatsappMessage: "Hello Dr. Mindtricks! I saw your website and I'd like to talk about a project.",

  // Public email address shown on the site.
  email: "hopejoseph254@gmail.com",

  // Instagram username, without the @.
  instagramHandle: "dr.mindtricks",

  // Calendly, Cal.com or similar. While empty, "Book a consultation"
  // opens the contact form with the consultation option chosen.
  bookingUrl: "",

  // Address of the Selftrick app.
  selftrickAppUrl: "https://selftrick.vercel.app",
};

export const closedNote = "Not taking clients yet";

const greeting = siteConfig.takingClients ? siteConfig.whatsappMessage : "Hello Dr. Mindtricks! I saw your website.";

export const whatsappLink = (message = greeting) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const instagramLink = `https://instagram.com/${siteConfig.instagramHandle}`;
