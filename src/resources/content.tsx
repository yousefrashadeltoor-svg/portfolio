import { About, BackToTop, Blog, Footer, Gallery, Home, Newsletter, Person, Search, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "JO",
  lastName: "",
  name: "JO",
  role: "Independent Builder",
  avatar: "/images/jo-profile.webp",
  email: "",
  location: "Africa/Cairo",
  languages: [],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Updates</>,
  description: <>No newsletter is published here.</>,
};

const backToTop: BackToTop = { label: "Back to top" };

const search: Search = {
  label: "Search",
  sections: { pages: "Pages", actions: "Actions", links: "Links" },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/yousefrashadeltoor-svg",
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal",
  localTime: false,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/jo-profile.webp",
  label: "Home",
  title: "JO — Independent Builder",
  description: "A personal portfolio documenting JO's digital product projects and work in progress.",
  headline: <>Building useful digital tools from real-world ideas.</>,
  featured: {
    display: true,
    title: <>DONAI / AI workspace</>,
    href: "/work/donai-ai-workspace",
  },
  subline: (
    <>
      I'm JO, an independent builder exploring AI workspaces, browser-first applications,
      media workflows, streaming tools, and productivity apps.
    </>
  ),
  ticker: [
    "AI workspaces",
    "Browser-first tools",
    "Media workflows",
    "Live-streaming utilities",
    "Productivity apps",
    "Offline-first experiences",
  ],
  contact: {
    title: "Explore the work",
    description: "The public GitHub profile is the place to follow repositories and project updates shared here.",
    links: ["GitHub"],
  },
  galleryMarquee: { title: "Gallery", linkLabel: "All photos" },
  featuredPosts: { title: "Writing", linkLabel: "All posts" },
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About JO",
  description: "About JO and the kinds of digital products currently being explored.",
  tableOfContent: { display: false, subItems: false },
  avatar: { display: true },
  calendar: { display: false, link: "" },
  intro: {
    display: true,
    title: "About",
    description: (
      <>
        I'm JO, an independent builder focused on shaping practical digital tools. My current
        projects explore AI-assisted workspaces, live-streaming control, media workflows, and
        offline-oriented productivity applications. This portfolio separates ongoing work from
        finished releases and does not present planned features as shipped products.
      </>
    ),
  },
  work: { display: false, title: "Employment", experiences: [] },
  studies: { display: false, title: "Education", institutions: [] },
  technical: { display: false, title: "Technical skills", skills: [] },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing",
  description: "No articles are currently published.",
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: "Projects by JO",
  description: "Projects and product ideas currently being designed or developed by JO.",
  relatedWriting: { title: "Related writing", fromProject: "From the project" },
  projectNavigation: { label: "More projects", previous: "Previous project", next: "Next project" },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery",
  description: "No public photo gallery is currently published.",
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  images: [],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
