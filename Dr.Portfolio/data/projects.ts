// 👉 Project info — send me your real projects and I'll swap these in.
const img = (file: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F${file}&w=1280&q=85`;

export interface Project {
  number: string;
  name: string;
  category: string;
  href: string;
  images: [string, string, string];
}

export const projects: Project[] = [
  {
    number: "01",
    name: "The Next thing",
    category: "Personal",
    href: "#",
    images: [
      img("hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png"),
      img("hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png"),
      img("hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png"),
    ],
  },
  {
    number: "02",
    name: "Your Project 02",
    category: "Personal",
    href: "#",
    images: [
      img("hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png"),
      img("hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png"),
      img("hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png"),
    ],
  },
  {
    number: "03",
    name: "KNVF",
    category: "Client",
    href: "#",
    images: [
      img("hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png"),
      img("hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png"),
      img("hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png"),
    ],
  },
  {
    number: "04",
    name: "Your Project 04",
    category: "Personal",
    href: "#",
    images: [
      img("hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png"),
      img("hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png"),
      img("hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png"),
    ],
  },
  {
    number: "05",
    name: "Your Project 05",
    category: "Client",
    href: "#",
    images: [
      img("hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png"),
      img("hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png"),
      img("hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png"),
    ],
  },
  {
    number: "06",
    name: "Your Project 06",
    category: "Personal",
    href: "#",
    images: [
      img("hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png"),
      img("hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png"),
      img("hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png"),
    ],
  },
];
