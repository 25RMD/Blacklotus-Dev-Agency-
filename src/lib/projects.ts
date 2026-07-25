export const projects = [
  {
    id: "01",
    title: "Black Lotus",
    client: "Black Lotus Dev Agency",
    year: "2025",
    role: "Frontend Developer",
    description: "Black Lotus is a premier web and software development agency delivering high-quality digital solutions. Built the corporate identity and client-facing platform.",
    url: "https://blacklotusdev.org",
    imgWebp: "/projects/blacklotus.webp",
    imgFallback: "/projects/blacklotus.jpg",
    detailImage: "/showcase/bl-desktop-hero.png",
    tags: ["Company", "Website", "Dev Agency"],
    brandColor: "#000000",
    textColor: "#ffffff"
  },
  {
    id: "02",
    title: "EE Wellness Hub",
    client: "EE Wellness Hub",
    year: "2025",
    role: "Frontend Developer",
    description: "EE Wellness is a wellness center in Abuja dedicated to holistic health. Developed a responsive website and mobile app for seamless client booking.",
    url: "https://eewellnesshub.com",
    imgWebp: "/projects/eewellness.webp",
    imgFallback: "/projects/eewellness.jpg",
    detailImage: "/projects/wellness.jpeg",
    tags: ["Company", "Website", "Mobile App"],
    brandColor: "#1B4332", // Deep green
    textColor: "#ffffff"
  },
  {
    id: "03",
    title: "Platz",
    client: "Platz",
    year: "2025",
    role: "Full Stack Developer",
    description: "A platform for tokenizing land into fractional tokens tradeable over the Ethereum blockchain, democratizing real estate investment via smart contracts.",
    url: "https://platz-landtokenization.vercel.app",
    imgWebp: "/projects/platz.webp",
    imgFallback: "/projects/platz.jpg",
    detailImage: "/projects/detail/platz.png",
    tags: ["Web3", "Website", "Ethereum"],
    brandColor: "#4285F4", // Ethereum-ish Blue/Tech
    textColor: "#ffffff"
  },
  {
    id: "04",
    title: "Tomsu Foundation",
    client: "Tomsu Development Foundation",
    year: "2025",
    role: "Frontend Developer",
    description: "An NGO with impactful actions across West Africa. Built the frontend platform to showcase initiatives, display impact, and facilitate donor engagement.",
    url: "https://tdf-front.pages.dev/",
    imgWebp: "/projects/tomsu.webp",
    imgFallback: "/projects/tomsu.jpg",
    detailImage: "/projects/detail/tomsu.png",
    tags: ["Company", "Website", "NGO"],
    brandColor: "#E63946", // NGO-ish Red
    textColor: "#ffffff"
  },
  {
    id: "05",
    title: "Tracklearn",
    client: "Tracklearn",
    year: "2025",
    role: "Frontend Developer",
    description: "An EdTech tool for school managements to ensure quality of lessons taught, featuring AI-aided learning for students — web dashboard and mobile app.",
    url: "https://tracklearn.org",
    imgWebp: "/projects/tracklearn.webp",
    imgFallback: "/projects/tracklearn.jpg",
    detailImage: "/projects/detail/tracklearn.png",
    tags: ["EdTech", "Website", "Mobile App"],
    brandColor: "#F4A261", // EdTech Orange
    textColor: "#111111"
  },
  {
    id: "06",
    title: "Precog",
    client: "Precog",
    year: "2025",
    role: "Full Stack Developer",
    description: "An advanced scam detection system for Solana memecoins that analyzes on-chain data to identify risks, helping traders make safer investment decisions.",
    url: "https://precog.trade",
    imgWebp: "/projects/precog.webp",
    imgFallback: "/projects/precog.jpg",
    detailImage: "/projects/detail/precog.png",
    tags: ["Crypto", "Website", "Solana"],
    brandColor: "#14F195", // Solana Green
    textColor: "#000000"
  },
  {
    id: "07",
    title: "MAGA Foundation",
    client: "Making Africa Great Again",
    year: "2024",
    role: "Full-Stack Website",
    description: "A fullstack website for an NGO focused on empowering African communities across the continent.",
    url: "https://makingafricagreatagain.org",
    imgWebp: "/projects/maga.svg",
    imgFallback: "/projects/maga.svg",
    detailImage: "/projects/ng.jpeg",
    tags: ["NGO", "Website", "Africa"],
    brandColor: "#0D3B66", // Deep Blue
    textColor: "#ffffff"
  },
  {
    id: "09",
    title: "Tabula Rasa",
    client: "Tabula Rasa",
    year: "2025",
    role: "Website",
    description: "Access the world's largest collection of African language data, ethically sourced and ready for AI training. Each dataset represents the voice and culture of millions.",
    url: "https://tabularasa.vercel.app/",
    imgWebp: "/projects/tabularasa.svg", // already lightweight
    imgFallback: "/projects/tabularasa.svg",
    detailImage: "/projects/detail/tabularasa.png",
    tags: ["AI", "Data", "Africa"],
    brandColor: "#8338EC", // AI Purple
    textColor: "#ffffff"
  },
  {
    id: "11",
    title: "RentMate",
    client: "RentMate",
    year: "2026",
    role: "Full Stack Developer",
    description: "RentMate is a smart co-living platform for Nigeria, connecting space providers with verified seekers through lifestyle matching, secure supported payments, agreement records, and trust-focused shared housing workflows.",
    url: "https://www.rentmateapp.org/",
    imgWebp: "/projects/detail/rentmate.png",
    imgFallback: "/projects/detail/rentmate.png",
    detailImage: "/projects/detail/rentmate.png",
    tags: ["PropTech", "Co-Living", "Payments"],
    brandColor: "#FFD700",
    textColor: "#111111"
  },
  {
    id: "12",
    title: "Owambe House",
    client: "Owambe House",
    year: "2026",
    role: "Frontend Developer",
    description: "Owambe House is a celebration-wear ecommerce experience for Nigerian occasion fashion, showcasing curated Aso-Ebi, Agbada, ready-to-wear pieces, accessories, custom sizing, and worldwide shipping.",
    url: "https://owambe-omega.vercel.app/",
    imgWebp: "/projects/detail/owambe.png",
    imgFallback: "/projects/detail/owambe.png",
    detailImage: "/projects/detail/owambe.png",
    tags: ["Fashion", "Ecommerce", "Culture"],
    brandColor: "#111111",
    textColor: "#ffffff"
  }
]

export type Project = typeof projects[0]

export function getProjectDetailImage(project: Project) {
  return project.detailImage || project.imgFallback
}
