// The only stages a project or product can have. Use the one that is true today.
export const statuses = {
  concept: { label: "Concept", meaning: "The idea and design are being worked out." },
  development: { label: "In development", meaning: "It is being built." },
  mvp: { label: "MVP", meaning: "A first working version is being tested." },
  live: { label: "Live", meaning: "It works, and you can use it now." },
  archived: { label: "Archived", meaning: "No longer worked on." },
};
