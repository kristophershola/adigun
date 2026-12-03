export interface Project {
  slug: string;
  title: string;
  year: string;
  role: string;
  client: string;
  deliverables: string[];
  heroImage: string;
  heroAlt: string;
  summary: string;
  challenges: string;
  solution: string;
  gallery: { src: string; alt: string }[];
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
}

const SHARED_GALLERY = [
  { src: "/images/BwJm3aVAwaLY80tDuYTWeikOUw.png", alt: "blurry portrait" },
  { src: "/images/NYYAllteMeNkdnDrcGWvM5RcHs.png", alt: "blurry portrait" },
  { src: "/images/lhqCsvDugyNFDPHlUdy6c1Yz9g.png", alt: "blurry portrait" },
  { src: "/images/TPSeZ7eMTAxK96mMmLWVfbF0exQ.png", alt: "blurry portrait" },
];

export const PROJECTS: Project[] = [
  {
    slug: "vexa",
    title: "Vexa",
    year: "2026",
    role: "Creative Direction",
    client: "Vexa Nuro",
    deliverables: ["Web Design", "Branding"],
    heroImage: "/images/amIthQxfFVvRUYnQfLs86vMBVSw.webp",
    heroAlt: "laptop mockup",
    summary:
      "A bold and structured brand system created to enhance recognition and consistency. The project focused on combining strong typography with a clear visual direction for lasting impact.",
    challenges:
      "Vexa struggles to stand out in a crowded, fast-paced market where many brands compete using similar bold aesthetics, making it difficult to create a distinct and memorable identity.",
    solution:
      "Vexa can overcome this by refining its brand voice and visual direction, focusing on sharper, more daring creative choices that clearly separate it from competitors.",
    gallery: SHARED_GALLERY,
    next: { slug: "luma", title: "Luma" },
  },
  {
    slug: "luma",
    title: "Luma",
    year: "2026",
    role: "Art Director",
    client: "Luma Jacky",
    deliverables: ["Photography", "Branding"],
    heroImage: "/images/rZPz893Fi9Un5YAW9N53ZnlR54.jpg",
    heroAlt: "wine glass mockup",
    summary:
      "A minimal and elegant portfolio designed to highlight visual storytelling. The layout keeps distractions away, allowing each image to stand out and communicate its own narrative.",
    challenges:
      "Luma’s minimal and clean style, while visually appealing, lacks emotional depth, making it harder to build a strong connection with its audience.",
    solution:
      "Luma can address this by incorporating storytelling and human-centered content that adds warmth and relatability without losing its simplicity.",
    gallery: SHARED_GALLERY,
    prev: { slug: "vexa", title: "Vexa" },
    next: { slug: "caro", title: "Caro" },
  },
  {
    slug: "caro",
    title: "Caro",
    year: "2025",
    role: "Photographer",
    client: "Caro Sisi",
    deliverables: ["Photography", "Branding"],
    heroImage: "/images/uNAl06InUbyoHXRvHrcWAev6jc.webp",
    heroAlt: "female carrying a tote bag",
    summary:
      "A refined digital experience designed to improve usability and engagement. The approach combined structured layouts with bold visuals to create a balanced and effective online presence.",
    challenges:
      "Caro faces difficulty differentiating itself in a saturated lifestyle market while trying to maintain authenticity and consistency.",
    solution:
      "Caro can solve this by leaning into genuine, value-driven messaging and creating consistent content that strengthens trust and brand loyalty.",
    gallery: SHARED_GALLERY,
    prev: { slug: "luma", title: "Luma" },
    next: { slug: "nova", title: "Nova" },
  },
  {
    slug: "nova",
    title: "Nova",
    year: "2026",
    role: "Art Direction",
    client: "Nova Vela",
    deliverables: ["Web Design", "Branding"],
    heroImage: "/images/sdyda41ZJBGGbbJAsTMNZnwXu6s.webp",
    heroAlt: "laptop mockup",
    summary:
      "A clean and modern identity built to reflect clarity and confidence. The project focused on simplifying the brand’s visual language while creating a strong and consistent presence across all touchpoints.",
    challenges:
      "Nova aims to be perceived as innovative and forward-thinking but lacks the visibility and strong positioning needed to support that perception.",
    solution:
      "Nova can improve this by investing in bold, high-impact campaigns and strategic collaborations that elevate its presence and reinforce its innovative image.",
    gallery: SHARED_GALLERY,
    prev: { slug: "caro", title: "Caro" },
  },
];

export const SERVICES = [
  {
    number: "01",
    title: "Art Direction",
    description:
      "A cohesive visual approach that reflects thoughtful storytelling, clear vision, and attention to detail.",
    image: "/images/wycehiGqo7tzr8IzbBaBPD2kqfU.jpg",
    alt: "stationery mockup",
  },
  {
    number: "02",
    title: "Graphic Design",
    description:
      "A refined design process that reflects thoughtful composition, strong visuals, and attention to solid detail.",
    image: "/images/tkm9AYyXgJCaQ3AR1SA4Isc.webp",
    alt: "frame mockup on a couch",
  },
  {
    number: "03",
    title: "Web Design",
    description:
      "A user-focused approach that reflects thoughtful interaction, prototyping and seamless experience,",
    image: "/images/1XHEx41f9rjqIA4WQcKlBkmOpWM.webp",
    alt: "laptop mockup",
  },
  {
    number: "04",
    title: "Brand Identity",
    description:
      "A distinctive identity system that reflects thoughtful strategy, clear positioning, and attention to detail.",
    image: "/images/nxQNuFBW0IOXNAQOLjykBO28.webp",
    alt: "stationery mockup",
  },
];

export const CLIENT_LOGOS = [
  { src: "/images/nLCHAaDNV3gUEopzzUw5gPNHg.png", alt: "Client logo 1" },
  { src: "/images/qWiEuoiNYuoZtDjQNqI7bpq0nFY.png", alt: "Client logo 2" },
  { src: "/images/8AEd1sF232xdskvyAeGOoZ5vc.png", alt: "Client logo 3" },
  { src: "/images/0KpRZ9dBtIzz6d1xOA0nCeEWc0I.png", alt: "Client logo 4" },
  { src: "/images/noHfjhJgknBOCWnO241ISWB3ctE.png", alt: "Client logo 5" },
];

export const AWARDS = [
  "Awwwards - Becoming",
  "Behance - Branding",
  "Behance - Illustration",
];

export const STATS = [
  {
    value: 47,
    prefix: "",
    suffix: "+",
    decimals: 0,
    label: "projects delivered",
    description:
      "Delivering thoughtful, high-quality work across a wide range of industries and clients.",
  },
  {
    value: 1.0,
    prefix: "$",
    suffix: "m",
    decimals: 1,
    label: "raised by clients",
    description:
      "Supporting brands and products that have successfully secured funding and growth.",
  },
  {
    value: 98,
    prefix: "",
    suffix: "%",
    decimals: 0,
    label: "client satisfaction",
    description:
      "Long-term partnerships are built on trust, clarity, and consistent results, creating a strong foundation",
  },
  {
    value: 10,
    prefix: "",
    suffix: "+",
    decimals: 0,
    label: "years of experience",
    description:
      "A proven track record of creating thoughtful, impactful design solutions that consistently deliver",
  },
];

export const SOCIAL_LINKS = [
  { label: "Behance", href: "https://www.behance.net/creative47" },
  { label: "Instagram", href: "https://www.instagram.com/47thegreat" },
  { label: "X (Twitter)", href: "https://x.com/47thegreat_" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/akinbinuakintayo/" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
