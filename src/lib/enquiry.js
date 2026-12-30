import { siteConfig } from "../siteConfig.js";

// Every enquiry goes through here. To send to an API or a form service
// later, change this file and leave the form as it is.
const clientTypes = [
  { id: "website", label: "Website development", kind: "project" },
  { id: "marketing", label: "Digital marketing", kind: "project" },
  { id: "poster", label: "Poster or advert", kind: "poster" },
  { id: "branding", label: "Branding and creative work", kind: "project" },
  { id: "automation", label: "AI automation", kind: "project" },
  { id: "consultancy", label: "Business consultancy", kind: "consultancy" },
  { id: "collaboration", label: "Partnership", kind: "business" },
  { id: "consultation", label: "Book a consultation", kind: "consultation" },
];
const openTypes = [{ id: "other", label: "Something else", kind: "general" }];

// Client enquiries are hidden while takingClients is false in siteConfig.js.
export const enquiryTypes = siteConfig.takingClients ? [...clientTypes, ...openTypes] : openTypes;

const labels = {
  name: "Name",
  organisation: "Business",
  website: "Website",
  size: "Poster size",
  timeline: "Timeline",
  availability: "Good times to talk",
};

export function composeEnquiry(typeId, values) {
  const type = enquiryTypes.find((t) => t.id === typeId);
  const details = Object.entries(labels)
    .filter(([key]) => values[key]?.trim())
    .map(([key, label]) => `${label}: ${values[key].trim()}`);
  const hello = siteConfig.takingClients ? `Hello Dr. Mindtricks! Enquiry: ${type.label}` : "Hello Dr. Mindtricks!";
  return [hello, details.join("\n"), values.message.trim()].join("\n\n");
}
