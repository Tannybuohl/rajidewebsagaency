export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
  skills: string[];
};

export const teamMembers: TeamMember[] = [
  {
    id: "founder",
    name: "Taiwo Raji",
    role: "Founder / Creative Director",
    bio: "Leads the studio across design and engineering — from first brief through a live Next.js site.",
    initials: "TR",
    image: "/profile.jpg?v=flip",
    skills: [
      "UI/UX Designer",
      "Frontend Developer",
      "Backend Developer",
      "Brand Designer",
    ],
  },
  {
    id: "design",
    name: "Vickardo",
    role: "UI/UX & Brand",
    bio: "Figma systems, visual identity, and interfaces built to convert — not just look finished.",
    initials: "VK",
    image: "/team/member-02.png",
    skills: ["UI/UX", "Brand", "Prototyping"],
  },
  {
    id: "engineering",
    name: "Pelzy",
    role: "Frontend & Apps",
    bio: "Production React and Next.js, plus app work when the product needs a native-quality client.",
    initials: "PZ",
    image: "/team/member-03.png",
    skills: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "delivery",
    name: "BKM",
    role: "Process & Support",
    bio: "Scoping, revisions, launch, and long-term support so design and development stay aligned.",
    initials: "BK",
    image: "/team/member-04.png",
    skills: ["Scoping", "Launch", "Support"],
  },
];
