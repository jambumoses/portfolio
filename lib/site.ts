import information from "@/app/data/information";

/** Public URL of the deployed site (GitHub Pages project site). */
export const SITE_URL = "https://jambumoses.github.io/portfolio";

export const SITE_TITLE = "Jambu Moses | Senior Software Engineer in Kampala, Uganda";

export const SITE_DESCRIPTION =
  "Jambu Moses is a senior software engineer and full stack developer in Kampala, Uganda with 6+ years building scalable enterprise software, REST APIs, React/Next.js and React Native apps, DevOps pipelines and secure systems.";

export const SHARE_IMAGE = {
  url: "/images/jambu-moses.jpg",
  width: 810,
  height: 1080,
  alt: "Jambu Moses, senior software engineer, at his desk",
};

/** schema.org Person data for Google's structured-data results. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jambu Moses",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${SHARE_IMAGE.url}`,
  jobTitle: information.title,
  description: SITE_DESCRIPTION,
  email: `mailto:${information.email}`,
  telephone: information.contacts[0].replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kampala",
    addressCountry: "UG",
  },
  worksFor: {
    "@type": "Organization",
    name: information.experience[0].company,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "ISBAT University",
  },
  knowsLanguage: ["English", "Luganda"],
  knowsAbout: [
    "Full Stack Software Development",
    "Enterprise Software Architecture",
    "REST API Development",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Laravel",
    "Django",
    "PostgreSQL",
    "Docker",
    "DevOps",
    "CI/CD",
    "Linux Administration",
    "Cyber Security",
    "Networking",
  ],
  sameAs: [information.account_links.linkIn.link, information.account_links.github.link],
};
