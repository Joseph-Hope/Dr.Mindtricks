// Everything on /services/content-month.
export const audience = [
  { title: "Coaches", text: "You help people one to one, and most of them find you by word of mouth." },
  { title: "Trainers and speakers", text: "You are clear in a room, and quiet online between events." },
  { title: "Consultants and authors", text: "You have years of ideas, and no time to turn them into posts." },
];

// price: also in the page title and description in src/lib/meta.js.
// founding: the opening offer. Set it to null once the places are taken.
export const contentMonth = {
  name: "Content Month",
  price: "US$300",
  terms: "Paid at the start of each month.",
  includes: [
    "4 short videos with captions, up to 60 seconds each",
    "8 designed posts",
    "Every caption written for you",
    "Scheduling on two platforms",
    "One round of changes",
    "A one-page report at the end of the month",
  ],
  founding: {
    title: "First three clients: US$200 a month",
    text: "The price holds for three months. In return, I can show the work I make for you, and you give me an honest review.",
  },
};

export const steps = [
  { title: "We talk once", text: "You tell me what you teach, who it is for and what people always ask you." },
  { title: "You approve the scripts", text: "I write the videos and posts from your ideas. Nothing is designed until you agree with the words." },
  { title: "I make everything", text: "You need a few good photos, and a voice recording if you want your own voice. No filming day." },
  { title: "It goes out on schedule", text: "You check the finished pieces, ask for changes, and I schedule the month." },
];
