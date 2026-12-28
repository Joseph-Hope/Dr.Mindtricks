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

// Finished posters, in the order shown. Each needs two files in /public/images/posters:
// <file>.webp at full size and <file>-560.webp, 560 pixels wide.
// motion: true plays a silent loop from /public/video/posters/<file>.mp4 while the poster is on screen.
// Home and Projects each show four of them, chosen in homePosters and projectPosters below.
// hero: true also shows it at the top of the page (three work best).
export const posters = [
  { file: "create", title: "Create", alt: "The word Create in giant red letters behind Dr. Mindtricks in an orange jacket", width: 1080, height: 1350, motion: true, hero: true },
  { file: "the-time-is-now", title: "The time is now", alt: "The words The time is now, with an alarm clock as the letter O above Dr. Mindtricks at a desk", width: 1080, height: 1350, motion: true, hero: true },
  { file: "great-minds", title: "Great minds", alt: "The words Great minds in large serif letters behind a dark portrait of Dr. Mindtricks", width: 1080, height: 1350, motion: true, hero: true },
  { file: "you-stopped-scrolling", title: "You stopped scrolling", alt: "The words You stopped scrolling above a torn-paper cut-out of Dr. Mindtricks", width: 1080, height: 1350, motion: true },
  { file: "mindtricks-cover", title: "Mindtricks cover", alt: "Magazine-style cover titled Mindtricks, with Dr. Mindtricks looking at the reader", width: 1080, height: 1350, motion: true },
  { file: "every-customer-is-watching", title: "Every customer is watching", alt: "Torn red paper opening on a pair of eyes drawn in fine lines, like a banknote", width: 1080, height: 1350, motion: true },
  { file: "likes-dont-pay-rent", title: "Likes don't pay rent", alt: "Dr. Mindtricks leaning over the words Likes don't pay rent, beside a crossed-out heart", width: 1080, height: 1350, motion: true },
  { file: "selftrick-live-now", title: "Selftrick: start small", alt: "Selftrick poster with the words Big goal? Start small, the Selftrick app on a phone and a Live now badge", width: 1080, height: 1350, motion: true },
  { file: "your-website-stays-open", title: "Your website stays open", alt: "The words You close at six, your website doesn't, over city lights at night", width: 1080, height: 1350, motion: true },
  { file: "think-create-grow", title: "Think. Create. Grow.", alt: "The words Think, Create, Grow, each wider than the last, above Dr. Mindtricks in round glasses", width: 1080, height: 1350, motion: true },
  { file: "meet-the-maker", title: "Meet the maker", alt: "Dr. Mindtricks leaning on a chair in front of five tall photo strips, labelled designer, marketer and developer", width: 1080, height: 1350, motion: true },
  { file: "now-booking", title: "Now booking", alt: "Story-sized poster with the words Now booking, spotlights and portraits in metal frames", width: 1080, height: 1920, motion: true },
];

export const homePosters = ["create", "the-time-is-now", "great-minds", "you-stopped-scrolling"];
export const projectPosters = ["every-customer-is-watching", "your-website-stays-open", "likes-dont-pay-rent", "meet-the-maker"];
