// ------------------------------------------------------------------
//  Dr.Mindtricks — site configuration
//  Edit the values below to personalise the portfolio.
// ------------------------------------------------------------------

export const siteConfig = {
  name: "Dr.Mindtricks",
  role: "Software Engineer & Creative Designer",

  // 👉 Replace with your own WhatsApp number: country code + number, digits only
  //    e.g. Egypt  -> "201012345678"   |   UK -> "447123456789"
  whatsappNumber: "+254742006166",
  whatsappMessage:
    "Hello Dr.Mindtricks! I saw your portfolio and I'd like to talk about a project.",

  // 👉 Replace with your Instagram username (no @)
  instagramHandle: "dr.mindtricks",

  // 👉 Replace with your own real photo (URL, or import a file from /src or /public)
  avatar: "/portrait-cutout.png",

  hobbies: ["Piano"],

  about: [
    "I'm a Software Engineer and Creative Designer with a Diploma in Software Engineering from GoMyCode, combining technical expertise with a passion for design, creativity, and digital innovation.",
    "I have hands-on experience developing software projects and building web-based solutions, alongside creative skills in graphic design, visual communication, and digital media production. I work with technologies such as HTML, CSS, JavaScript, React, and other modern development tools, as well as Adobe Creative Cloud applications for design and content creation.",
    "I enjoy transforming ideas into practical digital solutions, exploring emerging technologies, and creating experiences that bring together functionality, creativity, and innovation.",
    "My goal is to leverage technology and creative thinking to build meaningful solutions that make an impact.",
  ],
};

export const whatsappLink = () =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

export const instagramLink = () =>
  `https://instagram.com/${siteConfig.instagramHandle}`;
